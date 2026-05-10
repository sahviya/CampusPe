import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [showResendVerification, setShowResendVerification] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setShowResendVerification(error.message.toLowerCase().includes("email not confirmed"));
      toast({ title: "Login failed", description: error.message, variant: "destructive" });
    } else {
      setShowResendVerification(false);
      navigate("/");
    }
    setLoading(false);
  };

  const handleResendVerification = async () => {
    const normalizedEmail = email.trim();
    if (!normalizedEmail) {
      toast({ title: "Email required", description: "Enter your email first.", variant: "destructive" });
      return;
    }

    setResendLoading(true);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: normalizedEmail,
      options: { emailRedirectTo: window.location.origin },
    });

    if (error) {
      toast({ title: "Could not resend email", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Verification email sent", description: "Open the newest email and use that link." });
    }
    setResendLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">SEBI LODR Compliance Manager</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setShowResendVerification(false);
                }}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {showResendVerification && (
              <div className="rounded-md border border-border bg-background p-3 text-sm text-muted-foreground">
                Your email is still not verified. Use the newest verification email only.
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col gap-2">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
            {showResendVerification && (
              <Button type="button" variant="outline" className="w-full" onClick={handleResendVerification} disabled={resendLoading}>
                {resendLoading ? "Sending..." : "Resend verification email"}
              </Button>
            )}
            <p className="text-sm text-muted-foreground">
              Don't have an account? <Link to="/signup" className="text-primary underline">Sign up</Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default Login;
