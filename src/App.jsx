import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/features/auth/AuthProvider";
import { ProtectedRoute } from "@/features/auth/ProtectedRoute";
import { AccountProvider } from "@/features/account/AccountProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Splash } from "@/components/layout/Splash";
import { preloadable } from "@/lib/preload";

// Each page's code downloads only when it's first opened (faster first load on phones). The main
// tabs ({ preload: true }) also download in the background once the app is open (see lib/preload).
// A page whose code is already here renders straight away: through React.lazy it would still wait
// a round and show the loading placeholder for ~300ms, even with nothing left to download.
const page = (load, name, { preload = false } = {}) => {
  let Loaded = null;
  const loadOnce = () =>
    load().then((m) => {
      Loaded = m[name];
      return m;
    });
  if (preload) preloadable(loadOnce);
  const Lazy = lazy(() => loadOnce().then((m) => ({ default: m[name] })));
  return function Page(props) {
    // Chosen once per visit, so a page never remounts (and loses its state) when its code arrives.
    const [Component] = useState(() => Loaded ?? Lazy);
    return <Component {...props} />;
  };
};
const AuthPage = page(() => import("@/features/auth/AuthPage"), "AuthPage");
const MoviesPage = page(() => import("@/features/movies/MoviesPage"), "MoviesPage", { preload: true });
const MatchesPage = page(() => import("@/features/matches/MatchesPage"), "MatchesPage", { preload: true });
const SportsPage = page(() => import("@/features/sports/SportsPage"), "SportsPage", { preload: true });
const ProfilePage = page(() => import("@/features/profile/ProfilePage"), "ProfilePage", { preload: true });
const AdminPage = page(() => import("@/features/admin/AdminPage"), "AdminPage");
const HomeScreen = page(() => import("@/features/start/HomeScreen"), "HomeScreen", { preload: true });

// Games: each page loads when first opened.
const GamesLayout = page(() => import("@/features/games/GamesProvider"), "GamesLayout", { preload: true });
const GamesHub = page(() => import("@/features/games/GamesHub"), "GamesHub", { preload: true });
const QuizGame = page(() => import("@/features/games/QuizGame"), "QuizGame");
const GuessPlayer = page(() => import("@/features/games/GuessPlayer"), "GuessPlayer");
const HigherLower = page(() => import("@/features/games/HigherLower"), "HigherLower");
const Footle = page(() => import("@/features/games/Footle"), "Footle");
const ClubGrid = page(() => import("@/features/games/ClubGrid"), "ClubGrid");
const Keepy = page(() => import("@/features/games/Keepy"), "Keepy");
const Shootout = page(() => import("@/features/games/Shootout"), "Shootout");
const Tournaments = page(() => import("@/features/create/Tournaments"), "Tournaments");
const TournamentView = page(() => import("@/features/create/Tournaments"), "TournamentView");
const Lineups = page(() => import("@/features/create/Lineups"), "Lineups");
const LineupEditor = page(() => import("@/features/create/Lineups"), "LineupEditor");
const Predictor = page(() => import("@/features/games/Predictor"), "Predictor");
const BattleLobby = page(() => import("@/features/games/Battle"), "BattleLobby");
const BattleRoom = page(() => import("@/features/games/Battle"), "BattleRoom");
const DailyChallenge = page(() => import("@/features/games/MorePages"), "DailyChallenge");
const Leaderboards = page(() => import("@/features/games/MorePages"), "Leaderboards");
const GameProfile = page(() => import("@/features/games/MorePages"), "GameProfile");
const SubmitQuestion = page(() => import("@/features/games/MorePages"), "SubmitQuestion");
const Moderation = page(() => import("@/features/games/MorePages"), "Moderation");

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AccountProvider>
          <Suspense fallback={<Splash />}>
            <Routes>
              <Route path="/auth" element={<AuthPage />} />
              <Route element={<ProtectedRoute />}>
                <Route element={<AppShell />}>
                  <Route index element={<HomeScreen />} />
                  <Route path="movies" element={<MoviesPage />} />
                  <Route path="matches" element={<MatchesPage />} />
                  <Route path="sports" element={<SportsPage />} />
                  <Route path="games" element={<GamesLayout />}>
                    <Route index element={<GamesHub />} />
                    <Route path="quiz" element={<QuizGame key="quiz" kind="quiz" />} />
                    <Route path="daily" element={<DailyChallenge />} />
                    <Route path="daily-quiz" element={<QuizGame key="daily" kind="daily" />} />
                    <Route path="daily-player" element={<GuessPlayer key="daily-player" daily />} />
                    <Route path="shirt" element={<QuizGame key="shirt" kind="shirt" />} />
                    <Route path="clubs" element={<QuizGame key="clubs" kind="clubs" />} />
                    <Route path="trophy" element={<QuizGame key="trophy" kind="trophy" />} />
                    <Route path="xi" element={<QuizGame key="xi" kind="xi" />} />
                    <Route path="guess" element={<GuessPlayer key="guess" />} />
                    <Route path="career" element={<GuessPlayer key="career" mode="career" />} />
                    <Route path="hilo" element={<HigherLower />} />
                    <Route path="footle" element={<Footle />} />
                    <Route path="grid" element={<ClubGrid />} />
                    <Route path="keepy" element={<Keepy />} />
                    <Route path="shootout" element={<Shootout />} />
                    <Route path="tournaments" element={<Tournaments />} />
                    <Route path="tournaments/:id" element={<TournamentView />} />
                    <Route path="lineups" element={<Lineups />} />
                    <Route path="lineups/:id" element={<LineupEditor />} />
                    <Route path="predictor" element={<Predictor />} />
                    <Route path="battle" element={<BattleLobby />} />
                    <Route path="battle/:code" element={<BattleRoom />} />
                    <Route path="leaderboard" element={<Leaderboards />} />
                    <Route path="profile" element={<GameProfile />} />
                    <Route path="submit" element={<SubmitQuestion />} />
                    <Route path="moderate" element={<Moderation />} />
                    <Route path="admin" element={<Navigate to="/admin" replace />} />
                  </Route>
                  <Route path="profile" element={<ProfilePage />} />
                  <Route path="admin" element={<AdminPage />} />
                </Route>
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AccountProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
