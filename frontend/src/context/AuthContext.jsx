import { createContext, useContext } from 'react';

/**
 * Exercises 11.3 (the provider) and 11.4 (the guard).
 *
 * This is the ONE piece of genuinely global state in the app — which is why
 * it's a Context and board state isn't. It implements the auth flow diagram
 * in 03-backend.md exactly.
 */
const AuthContext = createContext(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}

export function AuthProvider({ children }) {
  // TODO 11.3: hold `token` (initialised FROM localStorage — a refresh must
  //            not log the user out), `user`, and `isLoading`.
  // TODO 11.3: when there's a token, call GET /api/auth/me to hydrate `user`.
  //            If that fails, the token is stale — clear it.
  // TODO 11.3: expose login(token) and logout(). Logout is purely client-side:
  //            clear localStorage. There is no logout endpoint.
  //
  // Why isLoading matters: without it, a refresh on /board briefly has no
  // user yet, ProtectedRoute sees no token, and the user gets a flash of
  // /login before landing back on the board.
  throw new Error('Exercise 11.3 not implemented');
}

export function ProtectedRoute({ children }) {
  // TODO 11.4: render a spinner while isLoading, the children if there's a
  //            token, and <Navigate to="/login" replace /> otherwise.
  throw new Error('Exercise 11.4 not implemented');
}
