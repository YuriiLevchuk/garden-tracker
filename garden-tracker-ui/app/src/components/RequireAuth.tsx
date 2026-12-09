import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { message } from "@/components/ui/toast";
import { getCurrentUser, SESSION_EXPIRED_EVENT } from "@/lib/api/auth-api";
import type { User } from "@/lib/api/shared/types";

// Lets only logged-in users reach nested routes, which read the user with useOutletContext.
export function RequireAuth() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    const handleSessionExpired = () => {
      if (!ignore) {
        message.error("Session expired", "Please sign in again.");
        setUser(null);
      }
    };

    window.addEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired);
    getCurrentUser()
      .then((nextUser) => { if (!ignore) setUser(nextUser); })
      .catch(() => { if (!ignore) setError(true); });

    return () => {
      ignore = true;
      window.removeEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired);
    };
  }, [attempt]);

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center p-4">
        <section role="alert" className="max-w-sm space-y-3 text-center">
          <h1 className="text-xl font-semibold">Unable to verify your session</h1>
          <p className="text-sm text-muted-foreground">Check your connection and try again.</p>
          <Button
            type="button"
            onClick={() => {
              setUser(undefined);
              setError(false);
              setAttempt((value) => value + 1);
            }}
          >
            Try again
          </Button>
        </section>
      </main>
    );
  }
  if (user === undefined) return null;
  if (user === null) return <Navigate to="/login" replace />;
  return <Outlet context={user} />;
}
