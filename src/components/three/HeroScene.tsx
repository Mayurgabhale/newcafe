"use client";

import * as THREE from "three";
import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import { Cup, CUP } from "./Cup";
import { Steam } from "./Steam";
import { stoneTexture } from "./textures";

const BG = "#EEE5D8";

/** Sculptural honed-stone table top with a softly chamfered edge. */
function StoneTable() {
  const tex = useMemo(() => stoneTexture(), []);
  return (
    <group>
      <mesh receiveShadow position-y={-0.13}>
        <cylinderGeometry args={[2.6, 2.52, 0.26, 160, 1]} />
        <meshStandardMaterial color="#ffffff" map={tex} bumpMap={tex} bumpScale={0.35} roughness={0.9} />
      </mesh>
      <mesh receiveShadow position-y={-0.004}>
        <torusGeometry args={[2.58, 0.02, 12, 160]} />
        <meshStandardMaterial color="#E3D5C1" roughness={0.9} />
      </mesh>
    </group>
  );
}

/**
 * Invisible window frame + a sprig of leaves between the sun and the table.
 * They write no colour, only shadows — giving the soft window-light pattern.
 */
function WindowGobo() {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), []);
  const leaves = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        p: [0.9 + Math.sin(i * 1.7) * 0.35, 0.9 + i * 0.11, Math.cos(i * 2.1) * 0.15] as [number, number, number],
        r: i * 0.9,
        s: 0.75 + ((i * 37) % 10) / 25,
      })),
    [],
  );
  return (
    <group position={[-2.2, 3.2, -1.2]} rotation={[0.35, 0.6, 0.15]}>
      {[-0.95, 0, 0.95].map((x) => (
        <mesh key={x} position={[x, 0, 0]} material={mat} castShadow>
          <boxGeometry args={[0.07, 2.6, 0.05]} />
        </mesh>
      ))}
      <mesh position={[0, 0.25, 0]} material={mat} castShadow>
        <boxGeometry args={[2.2, 0.07, 0.05]} />
      </mesh>
      {leaves.map((l, i) => (
        <mesh key={i} position={l.p} rotation={[0, 0, l.r]} scale={[0.08 * l.s, 0.2 * l.s, 0.02]} material={mat} castShadow>
          <sphereGeometry args={[1, 10, 10]} />
        </mesh>
      ))}
    </group>
  );
}

function Sun() {
  const light = useRef<THREE.DirectionalLight>(null);
  useFrame(({ clock }) => {
    if (!light.current) return;
    const t = clock.elapsedTime;
    // the afternoon drifts: shadows creep slowly, light breathes with passing clouds
    light.current.position.x = -4.2 + Math.sin(t * 0.05) * 0.5;
    light.current.position.z = -2.2 + Math.cos(t * 0.04) * 0.3;
    light.current.intensity = 2.8 + Math.sin(t * 0.13) * 0.18 + Math.sin(t * 0.31) * 0.06;
  });
  return (
    <directionalLight
      ref={light}
      position={[-4.2, 6.5, -2.2]}
      color="#FFE8CC"
      intensity={2.8}
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-bias={-0.0004}
      shadow-normalBias={0.02}
      shadow-camera-left={-3.5}
      shadow-camera-right={3.5}
      shadow-camera-top={3.5}
      shadow-camera-bottom={-3.5}
      shadow-camera-near={1}
      shadow-camera-far={16}
    />
  );
}

function Rig({ scroll, cup }: { scroll?: MotionValue<number>; cup: React.RefObject<THREE.Group | null> }) {
  const { camera, pointer, size } = useThree();
  const target = useRef(new THREE.Vector3());
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const s = scroll?.get() ?? 0;
    const intro = 1 - Math.pow(1 - Math.min(t / 3.2, 1), 3);
    const wide = size.width / size.height > 1.15;
    const d = THREE.MathUtils.damp;

    const tx = Math.sin(t * 0.11) * 0.16 + pointer.x * 0.22;
    const ty = 1.42 + Math.cos(t * 0.09) * 0.05 + pointer.y * 0.1 + s * 0.85;
    const tz = THREE.MathUtils.lerp(6.4, 4.4, intro) - s * 0.7;
    camera.position.set(d(camera.position.x, tx, 2.2, dt), d(camera.position.y, ty, 2.2, dt), d(camera.position.z, tz, 2.2, dt));

    target.current.set(wide ? -0.95 : 0, wide ? 0.42 : 0.6, 0);
    camera.lookAt(target.current);

    if (cup.current) {
      cup.current.rotation.y = -0.55 + Math.sin(t * 0.14) * 0.22 + s * 1.3;
    }
  });
  return null;
}

export default function HeroScene({ scroll, active = true, onReady }: { scroll?: MotionValue<number>; active?: boolean; onReady?: () => void }) {
  const cup = useRef<THREE.Group>(null);
  const [dpr, setDpr] = useState(1.6);

  return (
    <Canvas
      shadows
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 1.6, 6.4], fov: 30, near: 0.1, far: 40 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.02;
        scene.background = new THREE.Color(BG);
        scene.fog = new THREE.Fog(BG, 7, 13);
        requestAnimationFrame(() => onReady?.());
      }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.6)} />
      <hemisphereLight args={["#FFF6EA", "#D6C4AD", 0.55]} />
      <Sun />
      <Suspense fallback={null}>
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.4} color="#FFF1DE" position={[-4, 3, 2]} scale={[4, 4, 1]} />
          <Lightformer form="rect" intensity={0.8} color="#F5F0E8" position={[4, 2, 3]} scale={[3, 2, 1]} />
          <Lightformer form="circle" intensity={1.2} color="#FFE7C7" position={[0, 5, -2]} scale={2} />
        </Environment>
      </Suspense>

      <WindowGobo />
      <StoneTable />

      <Cup ref={cup} />
      <ContactShadows position={[0, 0.002, 0]} opacity={0.5} scale={3} blur={2.6} far={0.9} resolution={256} color="#4A332A" />
      <Steam position={[0, CUP.SAUCER_TOP + CUP.H, 0]} />

      {/* warm back wall to catch the window light */}
      <mesh position={[0, 2, -4.2]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#E9DFD1" roughness={1} />
      </mesh>

      <Rig scroll={scroll} cup={cup} />
    </Canvas>
  );
}
