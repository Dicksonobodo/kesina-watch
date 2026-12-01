import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { Clapperboard, ExternalLink, Play, X } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { api } from "@/lib/api";
import { cn } from "@/lib/cn";

/*
 * Movie sites, one card each. "Watch now" shows the site inside Dixon Watch when the site allows
 * being shown inside other sites, and opens it in a new tab when it doesn't (most big sites,
 * YouTube included). The Dixon server reads each site's rules (see server/src/frameCheck.js).
 */
const SITES = [
  {
    id: "free-movies",
    label: "Free movies",
    name: "Play movies here",
    url: "https://phono.cc",
    blurb: "Full-length films, free to watch: classics, action, family and more.",
    tone: "from-emerald-600/55 via-emerald-950/40 to-ink-950",
  },
];

const ease = [0.22, 1, 0.36, 1];

/** Movies: sites to watch films on, shown inside the app when they allow it. */
export function MoviesPage() {
  const [open, setOpen] = useState(null); // the site being shown inside the app

  return (
    <div className="pt-2 lg:pt-8">
      <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[.22em] text-signal uppercase">
        <Clapperboard className="size-3.5" /> Movies
      </p>
      <h1 className="mt-4 font-display text-[clamp(36px,6.5vw,72px)] leading-[0.95] font-extrabold tracking-[-0.035em]">
        Pick a film.
        <br />
        <span className="text-signal">Press play.</span>
      </h1>
      <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-mist-500">Free movie sites in one place. Tap Watch now to start browsing.</p>

      <div className="mt-8 grid gap-4">
        {SITES.map((site, i) => (
          <SiteCard key={site.id} site={site} index={i} onOpen={() => setOpen(site)} />
        ))}
      </div>

      {open && <SiteViewer site={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

/* ---------- one site ---------- */

function SiteCard({ site, index, onOpen }) {
  const embed = useEmbeddable(site.url); // null while checking, then true / false

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 * index, duration: 0.5, ease }}
      className="relative overflow-hidden rounded-[28px] ring-1 ring-white/10"
    >
      <div aria-hidden className={cn("absolute inset-0 bg-gradient-to-br", site.tone)} />
      <div aria-hidden className="absolute -top-16 -right-10 size-64 rounded-full bg-white/[.06] blur-2xl" />

      <div className="relative flex min-h-64 flex-col p-6 sm:p-7">
        <span className="font-mono text-[11px] tracking-[.18em] text-white/60 uppercase">{site.label}</span>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">{site.name}</h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">{site.blurb}</p>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
          {embed ? (
            <Button size="lg" onClick={onOpen}>
              <Play className="size-[18px]" fill="currentColor" /> Watch now
            </Button>
          ) : (
            // Not allowed inside the app, or not known yet: a plain link, so the new tab is never
            // stopped by a pop-up blocker.
            <a href={site.url} target="_blank" rel="noopener noreferrer" className={buttonClasses({ size: "lg" })}>
              <Play className="size-[18px]" fill="currentColor" /> Watch now
            </a>
          )}
          <span className="flex items-center gap-1.5 text-xs text-white/60">
            {embed === null ? (
              <>
                <Spinner className="size-3" /> Checking…
              </>
            ) : embed ? (
              "Opens here in Dixon Watch"
            ) : (
              <>
                <ExternalLink className="size-3.5" /> Opens in a new tab
              </>
            )}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

// Asks the Dixon server whether the site allows being shown inside the app. Offline server or
// any error: false, so Watch now opens a new tab.
function useEmbeddable(url) {
  const [embed, setEmbed] = useState(null);
  useEffect(() => {
    let live = true;
    api(`/frame-check?url=${encodeURIComponent(url)}`)
      .then((r) => live && setEmbed(Boolean(r?.embeddable)))
      .catch(() => live && setEmbed(false));
    return () => {
      live = false;
    };
  }, [url]);
  return embed;
}

/* ---------- a site shown inside the app ---------- */

function SiteViewer({ site, onClose }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] flex flex-col bg-ink-950"
      role="dialog"
      aria-label={site.name}
    >
      <div className="flex items-center gap-3 border-b border-white/[.08] px-3 pt-[max(.5rem,env(safe-area-inset-top))] pb-2">
        <button onClick={onClose} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full bg-white/[.06] transition hover:bg-white/[.12]">
          <X className="size-5" />
        </button>
        <p className="min-w-0 flex-1 truncate font-semibold">{site.name}</p>
        <a href={site.url} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "ghost", size: "sm" })}>
          <ExternalLink className="size-3.5" /> New tab
        </a>
      </div>
      <div className="relative flex-1">
        {!loaded && (
          <div className="absolute inset-0 grid place-items-center">
            <Spinner className="size-8 text-signal" />
          </div>
        )}
        <iframe
          src={site.url}
          title={site.name}
          onLoad={() => setLoaded(true)}
          className="absolute inset-0 size-full border-0 bg-white"
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          // No allow-top-navigation: the site can't take over the whole Dixon Watch tab.
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation"
        />
      </div>
    </motion.div>,
    document.body,
  );
}
