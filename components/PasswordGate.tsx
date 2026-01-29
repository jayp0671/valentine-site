"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type Props = { onUnlock: () => void };

export default function PasswordGate({ onUnlock }: Props) {
  const [value, setValue] = useState("");
  const [shake, setShake] = useState(false);

  // Change this now. Later we can move it to .env.local.
  const PASSWORD = useMemo(() => "II.XIV.MMXXVI", []);

  function submit() {
    if (value.trim() === PASSWORD) {
      sessionStorage.setItem("val_unlock", "1");
      onUnlock();
      return;
    }
    setShake(true);
    setTimeout(() => setShake(false), 420);
  }

  return (
    <div className="min-h-screen grid place-items-center px-6 grain">
      <div className="w-full max-w-md">
        <motion.div
          animate={shake ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
          transition={{ duration: 0.42 }}
          className="text-center"
        >
          <div className="font-serif text-3xl tracking-wide">For My Suhu</div>

          <div className="mt-6 hairline" />

          <div className="mt-6 text-sm tracking-[0.22em] uppercase text-[rgba(245,242,236,0.7)]">
            Enter password
          </div>

          <div className="mt-5">
            <input
              className="lux-input text-center"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              autoFocus
            />
            <div className="lux-underline" />
          </div>

          <div className="mt-7 flex justify-center">
            <button className="lux-btn" onClick={submit}>
              Unlock
            </button>
          </div>

          <div className="mt-6 text-xs text-[rgba(245,242,236,0.45)] tracking-wide">Private.</div>
        </motion.div>
      </div>
    </div>
  );
}
