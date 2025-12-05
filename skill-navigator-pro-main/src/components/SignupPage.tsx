import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Zap, CheckCircle, User } from "lucide-react";

interface SignupPageProps {
  onSignup: (email: string, name: string) => void;
  onSwitchToLogin: () => void;
}

const SignupPage = ({ onSignup, onSwitchToLogin }: SignupPageProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const passwordRequirements = [
    { label: "At least 6 characters", met: password.length >= 6 },
    { label: "Contains a number", met: /\d/.test(password) },
    { label: "Contains uppercase", met: /[A-Z]/.test(password) },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    if (!email.endsWith("@gmail.com")) {
      setError("Please use a Gmail address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("skils_users") || "[]");
    
    if (users.find((u: { email: string }) => u.email === email)) {
      setError("User already exists. Please login.");
      return;
    }

    users.push({ email, password, name: name.trim() });
    localStorage.setItem("skils_users", JSON.stringify(users));
    localStorage.setItem("skils_current_user", email);
    onSignup(email, name.trim());
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
      </div>

      <div className="glass-card p-8 w-full max-w-md animate-fade-in-up relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-accent mb-4">
            <Zap className="w-8 h-8 text-foreground" />
          </div>
          <h1 className="text-3xl font-display font-bold gradient-text">Create Account</h1>
          <p className="text-muted-foreground mt-2">Start your skill journey</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="animate-fade-in-up stagger-1 opacity-0">
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="input-field pl-11"
              />
            </div>
          </div>

          <div className="animate-fade-in-up stagger-2 opacity-0">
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

          <div className="animate-fade-in-up stagger-3 opacity-0">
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
            <div className="mt-2 space-y-1">
              {passwordRequirements.map((req, i) => (
                <div key={i} className={`flex items-center gap-2 text-xs ${req.met ? "text-success" : "text-muted-foreground"}`}>
                  <CheckCircle className={`w-3 h-3 ${req.met ? "opacity-100" : "opacity-30"}`} />
                  {req.label}
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-in-up stagger-4 opacity-0">
            <label className="block text-sm font-medium mb-2">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field pl-11"
              />
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p className="text-destructive text-xs mt-1">Passwords do not match</p>
            )}
          </div>

          {error && (
            <div className="animate-scale-in bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button type="submit" className="w-full btn-primary animate-fade-in-up stagger-5 opacity-0">
            Create Account
          </button>
        </form>

        <p className="text-center mt-6 text-muted-foreground animate-fade-in-up stagger-6 opacity-0">
          Already have an account?{" "}
          <button onClick={onSwitchToLogin} className="text-primary hover:underline font-medium">
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
