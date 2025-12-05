import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Zap } from "lucide-react";

interface LoginPageProps {
  onLogin: (email: string, name: string) => void;
  onSwitchToSignup: () => void;
}

const LoginPage = ({ onLogin, onSwitchToSignup }: LoginPageProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.endsWith("@gmail.com")) {
      setError("Please use a Gmail address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    const users = JSON.parse(localStorage.getItem("skills_users") || "[]");
    const user = users.find((u: { email: string; password: string }) => u.email === email);

    if (!user) {
      setError("User not found. Please sign up first.");
      return;
    }

    if (user.password !== password) {
      setError("Invalid password");
      return;
    }

    localStorage.setItem("skills_current_user", email);
    onLogin(email, user.name || email.split("@")[0]);
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
      </div>

      <div className="glass-card p-8 w-full max-w-md animate-fade-in-up relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary mb-4">
            <Zap className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-display font-bold gradient-text">Skills</h1>
          <p className="text-muted-foreground mt-2">Skill Gap Analyzer</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="animate-fade-in-up stagger-1 opacity-0">
            <label className="block text-sm font-medium mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@gmail.com"
                className="input-field pl-11"
              />
            </div>
          </div>

          <div className="animate-fade-in-up stagger-2 opacity-0">
            <label className="block text-sm font-medium mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field pl-11 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="animate-scale-in bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button type="submit" className="w-full btn-primary animate-fade-in-up stagger-3 opacity-0">
            Sign In
          </button>
        </form>

        <p className="text-center mt-6 text-muted-foreground animate-fade-in-up stagger-4 opacity-0">
          New user?{" "}
          <button onClick={onSwitchToSignup} className="text-primary hover:underline font-medium">
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
