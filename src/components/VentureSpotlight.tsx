import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Editorial masthead above the hero headline pairing a compact obsidian-plum
 * BVG logo crest with box-free typography directly on the luminous silk canvas.
 */
export default function VentureSpotlight() {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.aside
      aria-label="Belvo Ventures Group attribution"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="w-full max-w-[780px]"
    >
      <div className="flex flex-col items-start gap-3.5 sm:flex-row sm:items-center sm:gap-5">
        {/* Compact Sculpted Obsidian Crest framing the authentic white BVG logo */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="relative shrink-0 overflow-hidden rounded-xl px-4 py-2.5 sm:px-5 sm:py-3"
          style={{
            background: "linear-gradient(135deg, #0d0815 0%, #1d1030 100%)",
            border: hovered
              ? "1px solid rgba(157, 78, 221, 0.72)"
              : "1px solid rgba(123, 47, 190, 0.42)",
            boxShadow: hovered
              ? "inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 16px 32px rgba(16, 10, 26, 0.28), 0 0 24px rgba(157, 78, 221, 0.24)"
              : "inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 12px 26px rgba(16, 10, 26, 0.22), 0 0 16px rgba(123, 47, 190, 0.14)",
            transition: "border-color 0.3s ease, box-shadow 0.3s ease",
          }}
        >
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-2/3"
              style={{
                background:
                  "linear-gradient(105deg, transparent 15%, rgba(255, 255, 255, 0.14) 50%, transparent 85%)",
              }}
              initial={{ x: "-140%" }}
              animate={{ x: hovered ? "220%" : "-140%" }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            />
          )}
          <img
            src="/bvg-logo.png"
            alt="Belvo Ventures Group"
            className="relative z-10 h-8 w-auto object-contain sm:h-9"
            style={{
              filter: "drop-shadow(0 2px 8px rgba(157, 78, 221, 0.28))",
            }}
          />
        </motion.div>

        {/* Kinetic Vertical Royal-Purple Accent Bar */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? { opacity: 0 } : { scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.1, ease: EASE_OUT_EXPO }}
          className="h-[2px] w-16 shrink-0 rounded-full sm:h-auto sm:w-[2px] sm:self-stretch"
          style={{
            transformOrigin: "top left",
            background: "linear-gradient(180deg, #7B2FBE 0%, #9D4EDD 70%, rgba(123, 47, 190, 0.25) 100%)",
          }}
        />

        {/* Adjacent Attribution + One-Line Website Summary (box-free on silk) */}
        <div className="min-w-0 flex-1">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.14, ease: EASE_OUT_EXPO }}
            className="flex items-center gap-2"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B2FBE]"
              style={{
                boxShadow: hovered
                  ? "0 0 12px rgba(123, 47, 190, 0.9)"
                  : "0 0 6px rgba(123, 47, 190, 0.45)",
                transition: "box-shadow 0.3s ease",
              }}
            />
            <p
              className="m-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#161014] sm:text-xs"
              style={{
                lineHeight: 1.35,
                textShadow: "0 1px 12px rgba(255, 255, 255, 0.45)",
              }}
            >
              A VENTURE BY BELVO VENTURES GROUP{" "}
              <span className="text-[#7B2FBE]">(BVG)</span>
            </p>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.22, ease: EASE_OUT_EXPO }}
            className="mt-1 mb-0 text-[13px] font-medium text-[#2a2228]/90 sm:text-[13.5px]"
            style={{
              lineHeight: 1.45,
              textShadow: "0 1px 10px rgba(255, 255, 255, 0.4)",
            }}
          >
            Creative, digital marketing &amp; tech studio scaling brands globally.
          </motion.p>
        </div>
      </div>

      {/* Animated Editorial Hairline Divider */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.85, delay: prefersReducedMotion ? 0 : 0.26, ease: EASE_OUT_EXPO }}
        className="mt-4 h-px w-full max-w-[680px]"
        style={{
          transformOrigin: "left center",
          background: hovered
            ? "linear-gradient(90deg, #7B2FBE 0%, rgba(123, 47, 190, 0.45) 45%, transparent 100%)"
            : "linear-gradient(90deg, rgba(123, 47, 190, 0.6) 0%, rgba(22, 16, 20, 0.2) 55%, transparent 100%)",
          transition: "background 0.35s ease",
        }}
      />
    </motion.aside>
  );
}
