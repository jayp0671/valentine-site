"use client";

import { useEffect, useState } from "react";
import PasswordGate from "@/components/PasswordGate";
import SlideDeck from "@/components/SlideDeck";

export default function Page() {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const v = sessionStorage.getItem("val_unlock");
    if (v === "1") setUnlocked(true);
  }, []);

  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;

  return <SlideDeck />;
}
