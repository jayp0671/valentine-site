"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { SLIDES, Slide } from "./slides";

function BackgroundFX({ mood }: { mood: Slide["mood"] }) {
  if (mood === "CURTAIN_DAWN") {
    return (
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1410] via-[#0b0b0b] to-[#0b0b0b] opacity-90" />
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(1200px 600px at 30% 20%, rgba(232,216,181,0.15), transparent 60%)",
          }}
        />
      </div>
    );
  }

  if (mood === "STEAM") {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#0b0b0b]" />
        <motion.div
          className="absolute -inset-24 blur-2xl"
          animate={{ y: [20, -20, 20], opacity: [0.18, 0.26, 0.18] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(600px 420px at 40% 55%, rgba(245,242,236,0.16), transparent 70%)",
          }}
        />
      </div>
    );
  }

  if (mood === "BRUNCH_SOFT") {
    return (
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#0b0b0b]" />
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              "radial-gradient(900px 600px at 50% 25%, rgba(232,216,181,0.14), transparent 65%)",
          }}
        />
      </div>
    );
  }

  if (mood === "TV_GLOW") {
    return (
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#0b0b0b]" />
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: [0.12, 0.2, 0.14, 0.18] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(900px 520px at 60% 45%, rgba(140,170,255,0.12), transparent 65%)",
          }}
        />
      </div>
    );
  }

  if (mood === "CANDLE") {
    return (
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#0b0b0b]" />
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: [0.14, 0.22, 0.16] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(700px 520px at 40% 40%, rgba(232,216,181,0.14), transparent 65%)",
          }}
        />
      </div>
    );
  }

  if (mood === "BOKEH") {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#0b0b0b]" />
        <motion.div
          className="absolute inset-0"
          animate={{ x: [0, 12, 0], opacity: [0.18, 0.26, 0.18] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(420px 420px at 30% 35%, rgba(255,220,170,0.10), transparent 70%), radial-gradient(520px 520px at 70% 55%, rgba(255,140,180,0.08), transparent 72%)",
          }}
        />
      </div>
    );
  }

  if (mood === "CITY") {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#0b0b0b]" />
        <motion.div
          className="absolute inset-0"
          animate={{ x: [0, -24, 0], opacity: [0.16, 0.22, 0.16] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "linear-gradient(90deg, rgba(232,216,181,0.08), transparent 35%, rgba(232,216,181,0.06))",
          }}
        />
      </div>
    );
  }

  if (mood === "GOLD_FRAME") {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-[#0b0b0b]" />
      {/* No extra inner frame — global .frame already handles it */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0.08, 0.14, 0.08] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(900px 600px at 55% 40%, rgba(232,216,181,0.10), transparent 70%)",
        }}
      />
    </div>
  );
}

  if (mood === "REVEAL_NIGHT") {
    return (
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#0b0b0b]" />
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: [0.12, 0.22, 0.12] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(900px 600px at 65% 40%, rgba(232,216,181,0.12), transparent 70%)",
          }}
        />
      </div>
    );
  }

  return <div className="absolute inset-0 bg-[#0b0b0b]" />;
}

export default function SlideDeck() {
  const slides = useMemo(() => SLIDES, []);
  const [i, setI] = useState(0);

  const current = slides[i];
  const progress = ((i + 1) / slides.length) * 100;

  function next() {
    setI((v) => Math.min(v + 1, slides.length - 1));
  }

  return (
    <div className="min-h-screen relative overflow-hidden grain vignette">
      <BackgroundFX mood={current.mood} />
      {/*<div className="frame" />*/}

      {/* concierge chrome header */}
      <div className="absolute top-0 left-0 right-0 px-6 pt-5 flex items-center justify-between">
        <div className="text-xs tracking-[0.32em] uppercase text-[rgba(245,242,236,0.45)]">
          Suhu ✦ Valentine’s Suite
        </div>
        <div className="text-xs tracking-[0.32em] uppercase text-[rgba(232,216,181,0.55)]">
          {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </div>
      </div>

      {/* progress bar */}
      <div className="absolute top-0 left-0 right-0 px-6 pt-14">
        <div className="h-[1px] bg-[rgba(232,216,181,0.18)] rounded-full overflow-hidden">
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: "rgba(232,216,181,0.55)",
            }}
          />
        </div>
      </div>

      <div className="relative min-h-screen px-6">
        <div className="min-h-screen grid items-center">
          <div className="w-full max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
                  <div className="md:col-span-7 text-left">
                    {/* Title */}
                    <div className="font-serif text-5xl md:text-7xl tracking-[0.02em] leading-[0.95]">
                      {current.title}
                    </div>

                    {/* Metadata stack: time/chapter -> location -> dress code */}
                    <div className="mt-5 space-y-2">
                      <div className="text-xs tracking-[0.28em] uppercase text-[rgba(245,242,236,0.45)]">
                        {current.chapter}
                        {current.time ? ` • ${current.time}` : ""}
                      </div>

                      {current.location && (
                        <div className="text-xs tracking-[0.35em] uppercase text-[rgba(245,242,236,0.55)]">
                          {current.location}
                        </div>
                      )}

                      {current.dressCode && (
                        <div className="text-xs tracking-[0.30em] uppercase text-[rgba(232,216,181,0.70)]">
                          Dress code: {current.dressCode}
                        </div>
                      )}
                    </div>

                    {/* Body text */}
                    {current.lines.length > 0 && (
                      <div className="mt-10 max-w-xl space-y-4 text-lg md:text-xl text-[rgba(245,242,236,0.76)] leading-[1.65]">
                        {current.lines.map((line, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.12 + idx * 0.06, duration: 0.5 }}
                            className={clsx(
                              current.id === "PRIVATE" &&
                                idx === 0 &&
                                "text-[rgba(232,216,181,0.85)]"
                            )}
                          >
                            {line}
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {current.id === "END" && (
                      <div className="mt-12 text-xs tracking-[0.28em] uppercase text-[rgba(245,242,236,0.45)]">
                        Private.
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-5" />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* jewelry slider indicator */}
            <div className="mt-14 flex justify-center md:justify-start">
              <div className="w-56 h-[2px] bg-[rgba(245,242,236,0.14)] rounded-full relative overflow-hidden">
                <div
                  className="absolute top-0 h-full rounded-full"
                  style={{
                    width: `${Math.max(6, 100 / slides.length)}%`,
                    left: `${
                      (i / Math.max(1, slides.length - 1)) *
                      (100 - Math.max(6, 100 / slides.length))
                    }%`,
                    background: "rgba(232,216,181,0.85)",
                    transition: "left 260ms ease",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* bottom-right CTA */}
        {current.id !== "END" && (
          <div className="fixed bottom-10 right-10">
            <button className="lux-btn" onClick={next}>
              {current.cta ?? "Next"} <span className="ml-2">→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
