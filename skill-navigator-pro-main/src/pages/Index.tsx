import { useState, useEffect } from "react";
import LoginPage from "@/components/LoginPage";
import SignupPage from "@/components/SignupPage";
import Dashboard from "@/components/Dashboard";
import RoadmapPage from "@/components/RoadmapPage";

type Page = "login" | "signup" | "dashboard" | "roadmap";

const Index = () => {
  const [currentPage, setCurrentPage] = useState<Page>("login");
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [missingSkills, setMissingSkills] = useState<string[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("skils_current_user");
    if (savedUser) {
      setUserEmail(savedUser);
      // Get the user's name from stored users
      const users = JSON.parse(localStorage.getItem("skils_users") || "[]");
      const user = users.find((u: { email: string; name?: string }) => u.email === savedUser);
      setUserName(user?.name || savedUser.split("@")[0]);
      setCurrentPage("dashboard");
    }
  }, []);

  const handleLogin = (email: string, name: string) => {
    setUserEmail(email);
    setUserName(name);
    setCurrentPage("dashboard");
  };

  const handleSignup = (email: string, name: string) => {
    setUserEmail(email);
    setUserName(name);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("skils_current_user");
    setUserEmail("");
    setUserName("");
    setCurrentPage("login");
  };

  const handleNavigateToRoadmap = (skills: string[]) => {
    setMissingSkills(skills);
    setCurrentPage("roadmap");
  };

  const handleBackToDashboard = () => {
    setCurrentPage("dashboard");
  };

  switch (currentPage) {
    case "login":
      return (
        <LoginPage
          onLogin={handleLogin}
          onSwitchToSignup={() => setCurrentPage("signup")}
        />
      );
    case "signup":
      return (
        <SignupPage
          onSignup={handleSignup}
          onSwitchToLogin={() => setCurrentPage("login")}
        />
      );
    case "dashboard":
      return (
        <Dashboard
          userEmail={userEmail}
          userName={userName}
          onLogout={handleLogout}
          onNavigateToRoadmap={handleNavigateToRoadmap}
        />
      );
    case "roadmap":
      return (
        <RoadmapPage
          missingSkills={missingSkills}
          onBack={handleBackToDashboard}
        />
      );
    default:
      return null;
  }
};

export default Index;
