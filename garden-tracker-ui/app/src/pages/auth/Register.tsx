import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { register } from "@/lib/api/auth-api";

const gardenImage = "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1400&q=85";

export function RegisterPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError(null);
    setPending(true);
    try {
      await register(String(form.get("email")), String(form.get("password")));
      navigate("/garden");
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar auth />
      <main
        className="flex min-h-[calc(100vh-4rem)] justify-center bg-cover bg-center px-4 sm:px-8"
        style={{ backgroundImage: `url(${gardenImage})` }}
      >
        <section className="flex w-full max-w-2xl flex-col items-center bg-white px-8 py-16 sm:px-16">
          <h1 className="max-w-sm text-center text-4xl font-bold leading-none tracking-tight sm:text-5xl">
            Welcome to Garden Tracker!
          </h1>

          <form
            className="mt-12 w-full max-w-xs"
            onSubmit={handleSubmit}
            >
            <div className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-xs">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="password" className="text-xs">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={72}
                  required
                  className="mt-1.5"
                />
              </div>
            </div>

            {error && <p role="alert" className="mt-3 text-xs text-destructive">{error}</p>}

            <div className="mt-4 flex gap-2">
              <Button type="reset" variant="outline">
                Reset
              </Button>
              <Button type="submit" disabled={pending} className="bg-green-700 text-white hover:bg-green-800">
                Register
              </Button>
            </div>
          </form>

          <div className="mt-16 w-full max-w-xs">
            <p className="text-xs font-medium">Already have an account?</p>
            <Button render={<Link to="/login" />} size="lg" className="mt-2 w-full">
              Login
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
