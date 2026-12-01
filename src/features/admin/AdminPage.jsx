import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { GamesSection } from "@/features/games/GamesAdmin";
import { useAccount } from "@/features/account/AccountProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { Spinner } from "@/components/ui/Spinner";

/** Admin: players, games and questions. Admins are the emails in ADMIN_EMAILS on Vercel. */
export function AdminPage() {
  const { admin, loaded } = useAccount();

  if (!loaded) return <Centered><Spinner className="size-6 text-signal" /></Centered>;
  if (!admin)
    return (
      <Centered>
        <ShieldAlert className="mx-auto size-10 text-mist-700" />
        <p className="mt-4 font-display text-xl font-bold">Admins only</p>
        <p className="mt-2 text-sm text-mist-500">Add your sign-in email to ADMIN_EMAILS on Vercel to open this page.</p>
      </Centered>
    );

  return (
    <div>
      <PageHeader eyebrow="Dixon Watch" title="Admin" description="Players, games and questions." />

      <div className="mt-10 mb-4 flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold tracking-tight">Games</h2>
        <Link to="/games/moderate" className="text-sm font-semibold text-signal">
          Review questions →
        </Link>
      </div>
      <GamesSection />
    </div>
  );
}

function Centered({ children }) {
  return <div className="grid min-h-[50vh] place-items-center text-center">{<div>{children}</div>}</div>;
}
