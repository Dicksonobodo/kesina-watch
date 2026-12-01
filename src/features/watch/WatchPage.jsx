import { motion } from "motion/react";
import { Clock, ExternalLink, Play } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/*
 * A page of watch links, one card each: Movies and Live matches. Each page only gives its
 * words and its list of sites:
 *   { id, label, name, url, blurb, tone }
 * "Watch now" opens the site in a new tab: a plain link, so it's never stopped by a pop-up
 * blocker. A site whose url is still empty shows "Coming soon" instead.
 */

const ease = [0.22, 1, 0.36, 1];

export function WatchPage({ icon: Icon, eyebrow, title, highlight, intro, sites }) {
  return (
    <div className="pt-2 lg:pt-8">
      <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[.22em] text-signal uppercase">
        <Icon className="size-3.5" /> {eyebrow}
      </p>
      <h1 className="mt-4 font-display text-[clamp(36px,6.5vw,72px)] leading-[0.95] font-extrabold tracking-[-0.035em]">
        {title}
        <br />
        <span className="text-signal">{highlight}</span>
      </h1>
      <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-mist-500">{intro}</p>

      <div className="mt-8 grid gap-4">
        {sites.map((site, i) => (
          <SiteCard key={site.id} site={site} index={i} />
        ))}
      </div>
    </div>
  );
}

function SiteCard({ site, index }) {
  const ready = Boolean(site.url);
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
          {ready ? (
            <>
              <a href={site.url} target="_blank" rel="noopener noreferrer" className={buttonClasses({ size: "lg" })}>
                <Play className="size-[18px]" fill="currentColor" /> Watch now
              </a>
              <span className="flex items-center gap-1.5 text-xs text-white/60">
                <ExternalLink className="size-3.5" /> Opens in a new tab
              </span>
            </>
          ) : (
            <span className={buttonClasses({ size: "lg", variant: "ghost", className: "pointer-events-none opacity-70" })} aria-disabled="true">
              <Clock className="size-[18px]" /> Coming soon
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
