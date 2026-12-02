"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/** Elegant first-visit intro (once per session, skipped under reduced motion). */
export function Loader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("mew-intro") === "1"; } catch { /* storage unavailable */ }
    if (reduce || seen) { setShow(false); return; }
    try { sessionStorage.setItem("mew-intro", "1"); } catch { /* ignore */ }
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => setShow(false), 2100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!show) document.documentElement.style.overflow = "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ivory"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="relative overflow-hidden">
            <motion.div
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(3.5rem,10vw,7rem)] font-light leading-none tracking-[-0.03em] text-espresso"
            >
              <motion.svg
                viewBox="0 0 40 10"
                className="mx-auto mb-1 h-[0.22em] w-[0.6em]"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                <path d="M3 10 7.5 1.5 12 10Z" fill="currentColor" />
                <path d="M26 10 30.5 1.5 35 10Z" fill="currentColor" />
              </motion.svg>
              mew
            </motion.div>
          </div>
          <div className="mt-8 h-px w-40 overflow-hidden bg-espresso/10">
            <motion.div
              className="h-full origin-left bg-espresso"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
            />
          </div>
          <motion.p
            className="eyebrow mt-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            A little pause
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
