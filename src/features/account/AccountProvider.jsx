import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/features/auth/AuthProvider";
import { gamesApi } from "@/lib/games";

/**
 * What the server says about the signed-in user: admin? The games function on Vercel knows the
 * admin emails (ADMIN_EMAILS there).
 */
const AccountContext = createContext(null);
const EMPTY = { admin: false };

export function AccountProvider({ children }) {
  const { user } = useAuth();
  const [account, setAccount] = useState(EMPTY);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    let next = EMPTY;
    if (user) {
      try {
        const me = await gamesApi("me");
        if (me.admin) next = { admin: true };
      } catch {
        /* games not set up yet */
      }
    }
    setAccount(next);
    setLoaded(true);
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const value = useMemo(() => ({ ...account, loaded, refresh }), [account, loaded, refresh]);
  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export function useAccount() {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error("useAccount must be used inside <AccountProvider>");
  return ctx;
}
