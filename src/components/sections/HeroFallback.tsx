"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Static hero still for phones, low-power devices and reduced motion.
 * Uses /images/hero-still.jpg when supplied (e.g. a photograph, or a render of
 * the 3D scene); otherwise a hand-tuned vector still life in brand tones.
 */
export function HeroFallback() {
  const [photo, setPhoto] = useState(true);
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#EEE5D8]" aria-hidden>
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="hf-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#EFE7DB" />
            <stop offset="1" stopColor="#E6DBCB" />
          </linearGradient>
          <radialGradient id="hf-table" cx="0.45" cy="0.2" r="0.9">
            <stop offset="0" stopColor="#EADFCF" />
            <stop offset="1" stopColor="#D3C2AB" />
          </radialGradient>
          <linearGradient id="hf-cup" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FBF7F1" />
            <stop offset="0.35" stopColor="#F3ECE1" />
            <stop offset="0.8" stopColor="#D9CCBA" />
            <stop offset="1" stopColor="#C2B29E" />
          </linearGradient>
          <radialGradient id="hf-coffee" cx="0.45" cy="0.4" r="0.7">
            <stop offset="0" stopColor="#9C6A47" />
            <stop offset="0.8" stopColor="#6B4430" />
            <stop offset="1" stopColor="#4A2E20" />
          </radialGradient>
          <filter id="hf-blur"><feGaussianBlur stdDeviation="14" /></filter>
          <filter id="hf-blur-sm"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>

        <rect width="1000" height="1000" fill="url(#hf-wall)" />
        {/* window light on the wall */}
        <g opacity="0.55" filter="url(#hf-blur)">
          <polygon points="80,60 360,60 300,520 20,520" fill="#FFF7EA" />
          <polygon points="400,60 680,60 620,520 340,520" fill="#FFF7EA" />
        </g>
        {/* table */}
        <ellipse cx="560" cy="900" rx="760" ry="300" fill="url(#hf-table)" />
        {/* light patch + leaf shadows on table */}
        <g filter="url(#hf-blur)" opacity="0.5">
          <polygon points="150,700 620,660 760,860 260,930" fill="#FFF3E2" />
        </g>
        <g filter="url(#hf-blur-sm)" opacity="0.18" fill="#4A332A">
          <ellipse cx="300" cy="760" rx="38" ry="12" transform="rotate(-20 300 760)" />
          <ellipse cx="350" cy="790" rx="30" ry="10" transform="rotate(25 350 790)" />
          <ellipse cx="250" cy="805" rx="34" ry="11" transform="rotate(10 250 805)" />
        </g>
        {/* saucer */}
        <ellipse cx="640" cy="742" rx="250" ry="62" fill="#4A332A" opacity="0.16" filter="url(#hf-blur-sm)" />
        <ellipse cx="630" cy="728" rx="240" ry="58" fill="#E8DFD2" />
        <ellipse cx="630" cy="722" rx="232" ry="52" fill="#F6F1E9" />
        <ellipse cx="630" cy="724" rx="150" ry="30" fill="#E3D8C8" />
        {/* handle */}
        <path d="M772 560c70-8 92 40 74 84-14 34-50 50-86 46" fill="none" stroke="#E4D9C9" strokeWidth="26" strokeLinecap="round" />
        <path d="M772 560c70-8 92 40 74 84-14 34-50 50-86 46" fill="none" stroke="#FBF7F1" strokeWidth="10" strokeLinecap="round" opacity="0.6" transform="translate(-4 -4)" />
        {/* cup body */}
        <path d="M478 490 Q482 690 560 718 Q630 736 700 718 Q778 690 782 490 Z" fill="url(#hf-cup)" />
        {/* ears */}
        <path d="M560 486 574 444 592 486Z" fill="#E9DFD1" />
        <path d="M668 486 686 444 700 486Z" fill="#E9DFD1" />
        {/* rim + coffee */}
        <ellipse cx="630" cy="490" rx="152" ry="34" fill="#F7F2EA" />
        <ellipse cx="630" cy="494" rx="138" ry="27" fill="url(#hf-coffee)" />
        <path d="M630 512c-30-8-48-18-46-28 2-8 14-10 22-6 10 4 18 12 24 18 6-6 14-14 24-18 8-4 20-2 22 6 2 10-16 20-46 28z" fill="#F2E6D4" opacity="0.92" />
        {/* steam */}
        <g filter="url(#hf-blur-sm)" opacity="0.5" stroke="#FFFFFF" strokeWidth="14" fill="none" strokeLinecap="round">
          <path d="M610 440c-20-40 24-60 4-110s20-70 10-110" />
          <path d="M660 450c-16-36 20-56 4-96" opacity="0.7" />
        </g>
      </svg>
      {photo && (
        <Image
          src="/images/hero-still.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          onError={() => setPhoto(false)}
        />
      )}
    </div>
  );
}
