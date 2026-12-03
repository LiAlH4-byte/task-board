import TODO from './TODO.jsx';
import BoardPage from './pages/BoardPage.jsx';

/**
 * Exercise 5h.1 — replace this with a BrowserRouter and four routes:
 *
 *   /         → redirect to /board
 *   /login    → <LoginPage />
 *   /signup   → <SignupPage />
 *   /board    → <BoardPage />        (wrapped in <ProtectedRoute> at 11.4)
 *   *         → redirect to /board
 *
 * Until then, BoardPage renders directly so you can build it.
 */
export default function App() {
  return (
    <>
      <TODO exercise="5h.1">
        No router yet — /board is hardcoded. Add BrowserRouter and the four routes.
      </TODO>
      <BoardPage />
    </>
  );
}
