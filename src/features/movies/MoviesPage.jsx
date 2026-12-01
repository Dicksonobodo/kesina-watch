import { Clapperboard } from "lucide-react";
import { WatchPage } from "@/features/watch/WatchPage";

/*
 * Movie sites, one card each. To change a link, edit `url` (keep the quotes). To add a card,
 * copy one { … } block and give it a new id. An empty url shows "Coming soon".
 */
const SITES = [
  {
    id: "free-movies",
    label: "Free movies",
    name: "Play movies here",
    url: "https://www.youtube.com/feed/storefront?bp=ogUCKAU%3D",
    blurb: "Full-length films, free to watch: classics, action, family and more.",
    tone: "from-signal/30 via-ink-800/60 to-ink-950",
  },
];

/** Movies: sites to watch films on. */
export function MoviesPage() {
  return (
    <WatchPage
      icon={Clapperboard}
      eyebrow="Movies"
      title="Pick a film."
      highlight="Press play."
      intro="Free movie sites in one place. Tap Watch now to start browsing."
      sites={SITES}
    />
  );
}
