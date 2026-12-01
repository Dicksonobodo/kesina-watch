import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RotateCw } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";

// After this long, say something instead of pulsing forever (a slow or dropped connection).
const SLOW_AFTER_MS = 8000;

/**
 * Shown while the app starts (checking sign-in, loading a page). It looks exactly like the loader
 * in index.html, which shows before any script arrives, so the hand-over can't be seen.
 */
export function Splash() {
  const reduceMotion = useReducedMotion();
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSlow(true), SLOW_AFTER_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed inset-0 grid place-items-center" role="status" aria-label="Loading Dixon Watch">
      <div className="flex flex-col items-center gap-[22px]">
        <motion.div
          animate={reduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <LogoMark className="size-12" />
        </motion.div>
        <span className="block h-[3px] w-[120px] overflow-hidden rounded-[3px] bg-white/[.08]">
          <span className="block h-full w-[40%] animate-boot rounded-[3px] bg-signal motion-reduce:animate-none" />
        </span>
        {slow && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-3 text-center">
            <p className="text-sm text-mist-500">Taking longer than usual. Check your connection.</p>
            <button
              onClick={() => location.reload()}
              className="inline-flex items-center gap-2 rounded-full bg-white/[.06] px-4 py-2 text-sm font-semibold text-mist-100 ring-1 ring-white/10 transition hover:bg-white/[.1]"
            >
              <RotateCw className="size-4" /> Reload
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
