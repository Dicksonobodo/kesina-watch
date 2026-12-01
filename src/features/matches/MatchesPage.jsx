import { Tv } from "lucide-react";
import { WatchPage } from "@/features/watch/WatchPage";

/*
 * Sites to watch live matches on, one card each. Put the link in `url` (keep the quotes):
 *   url: "https://…",
 * Until then the card shows "Coming soon". To add a card, copy one { … } block and give it a
 * new id.
 */
const SITES = [
  {
    id: "live-matches",
    label: "Live matches",
    name: "Watch live matches",
    url: "https://www.score808live.tv",
    blurb: "Football and more, streaming live. Tap Watch now and join the game.",
    tone: "from-rose-600/55 via-rose-950/40 to-ink-950",
  },
  {
    id: "live-matches-2",
    label: "Live matches",
    name: "More live matches",
    url: "https://famelack.com",
    blurb: "Another place to catch the game live.",
    tone: "from-signal/25 via-ink-800/60 to-ink-950",
  },
  {
    id: "live-matches-2",
    label: "Live matches",
    name: "More live matches",
    url: "https://crackstreams.sc",
    blurb: "Another place to catch the game live.",
    tone: "from-signal/25 via-ink-800/60 to-ink-950",
  },
  {
    id: "live-matches-2",
    label: "Live matches",
    name: "More live matches",
    url: "https://baller24.st",
    blurb: "Another place to catch the game live.",
    tone: "from-signal/25 via-ink-800/60 to-ink-950",
  },
];

/** Live matches: sites to watch games live. */
export function MatchesPage() {
  return (
    <WatchPage
      icon={Tv}
      eyebrow="Live matches"
      title="Kick-off."
      highlight="Watch it live."
      intro="Live matches in one place. Tap Watch now to join the game."
      sites={SITES}
    />
  );
}
