"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      const t = setTimeout(() => setHide(true), 500);
      return () => clearTimeout(t);
    }
  }, [loading]);

  if (hide) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-cloud dark:bg-[#0B1B2E] transition-opacity duration-500 ${
        loading ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <span className="absolute inset-0 rounded-full border-2 border-sky-pale dark:border-sky-deep/30" />
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-sky-deep animate-spin" />
        </div>
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-mist">
          loading sky
        </p>
      </div>
    </div>
  );
}
