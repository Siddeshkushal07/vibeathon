import { useState, useMemo } from "react";
import { LogOut, Briefcase, Target, ExternalLink, ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { jobs, jobCategories, getResourcesForSkill, type JobData } from "@/data/jobsData";

interface DashboardProps {
  userEmail: string;
  userName: string;
  onLogout: () => void;
  onNavigateToRoadmap: (missingSkills: string[]) => void;
}

const Dashboard = ({ userEmail, userName, onLogout, onNavigateToRoadmap }: DashboardProps) => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedJob, setSelectedJob] = useState<JobData | null>(null);
  const [knownSkills, setKnownSkills] = useState<string[]>([]);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showJobDropdown, setShowJobDropdown] = useState(false);

  const filteredJobs = useMemo(() => {
    if (!selectedCategory) return [];
    return jobs.filter(job => job.category === selectedCategory);
  }, [selectedCategory]);

  const missingSkills = useMemo(() => {
    if (!selectedJob) return [];
    return selectedJob.skills.filter(skill => !knownSkills.includes(skill));
  }, [selectedJob, knownSkills]);

  const allSkillsForJob = selectedJob?.skills || [];

  const toggleSkill = (skill: string) => {
    setKnownSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setSelectedJob(null);
    setKnownSkills([]);
    setShowCategoryDropdown(false);
  };

  const handleJobSelect = (job: JobData) => {
    setSelectedJob(job);
    setKnownSkills([]);
    setShowJobDropdown(false);
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 glass-card border-0 border-b rounded-none">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Target className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg gradient-text">Skils</h1>
              <p className="text-xs text-muted-foreground">{userEmail}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="btn-secondary flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 relative z-10">
        {/* Welcome Message */}
        <div className="mb-8 animate-fade-in-up">
          <div className="glass-card p-6 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-pulse-glow">
                <Sparkles className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold">
                  Welcome back, <span className="gradient-text">{userName}</span>!
                </h2>
                <p className="text-muted-foreground mt-1">
                  Ready to discover your path to success? Let's analyze your skills.
                </p>
              </div>
            </div>
          </div>
          
          <h3 className="text-xl font-display font-semibold mb-2">Skill Gap Analyzer</h3>
          <p className="text-muted-foreground">Select your target job and identify your skill gaps</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Job Selection */}
          <div className="lg:col-span-1 animate-fade-in-up stagger-1 opacity-0 relative z-40">
            <div className="glass-card p-6 space-y-6 overflow-visible">
              <div className="relative">
                <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Select Job Category
                </h3>
                
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowCategoryDropdown(!showCategoryDropdown);
                      setShowJobDropdown(false);
                    }}
                    className="w-full input-field flex items-center justify-between"
                  >
                    <span className={selectedCategory ? "text-foreground" : "text-muted-foreground"}>
                      {selectedCategory || "Choose category..."}
                    </span>
                    <ChevronDown className={`w-5 h-5 transition-transform ${showCategoryDropdown ? "rotate-180" : ""}`} />
                  </button>
                  {showCategoryDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-xl p-2 z-[100] max-h-60 overflow-y-auto">
                      {jobCategories.map(category => (
                        <button
                          key={category}
                          onClick={() => handleCategorySelect(category)}
                          className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-foreground"
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {selectedCategory && (
                <div className="animate-fade-in relative">
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">Select Job Role</h4>
                  <div className="relative">
                    <button
                      onClick={() => {
                        setShowJobDropdown(!showJobDropdown);
                        setShowCategoryDropdown(false);
                      }}
                      className="w-full input-field flex items-center justify-between"
                    >
                      <span className={selectedJob ? "text-foreground" : "text-muted-foreground"}>
                        {selectedJob?.title || "Choose job role..."}
                      </span>
                      <ChevronDown className={`w-5 h-5 transition-transform ${showJobDropdown ? "rotate-180" : ""}`} />
                    </button>
                    {showJobDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-xl p-2 z-[100] max-h-60 overflow-y-auto">
                        {filteredJobs.map(job => (
                          <button
                            key={job.title}
                            onClick={() => handleJobSelect(job)}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-foreground"
                          >
                            {job.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {selectedJob && (
                <div className="animate-scale-in border-t border-border/50 pt-6">
                  <h3 className="font-display font-semibold text-lg mb-2">Your Known Skills</h3>
                  <p className="text-sm text-muted-foreground mb-4">Click skills you already know</p>
                  <div className="flex flex-wrap gap-2">
                    {allSkillsForJob.map(skill => (
                      <button
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={`skill-chip ${knownSkills.includes(skill) ? "skill-chip-active" : "skill-chip-inactive"}`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Missing Skills & Resources */}
          <div className="lg:col-span-2 animate-fade-in-up stagger-2 opacity-0 relative z-10">
            {selectedJob ? (
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-display font-semibold text-xl">Missing Skills</h3>
                    <p className="text-sm text-muted-foreground">
                      {missingSkills.length > 0
                        ? `${missingSkills.length} skills to learn for ${selectedJob.title}`
                        : "You have all the required skills!"}
                    </p>
                  </div>
                  {missingSkills.length > 0 && (
                    <button
                      onClick={() => onNavigateToRoadmap(missingSkills)}
                      className="btn-primary flex items-center gap-2"
                    >
                      Generate Roadmap
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {missingSkills.length > 0 ? (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {missingSkills.map((skill, index) => {
                      const resources = getResourcesForSkill(skill);
                      return (
                        <div
                          key={skill}
                          className="resource-card animate-fade-in-up"
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <h4 className="font-semibold text-primary mb-3">{skill}</h4>
                          <div className="space-y-2">
                            {resources.slice(0, 2).map((resource, i) => (
                              <a
                                key={i}
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                              >
                                <ExternalLink className="w-3 h-3 group-hover:text-primary" />
                                <span className="truncate">{resource.name}</span>
                                <span className="text-xs bg-muted px-2 py-0.5 rounded">{resource.platform}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-success/20 flex items-center justify-center">
                      <Target className="w-10 h-10 text-success" />
                    </div>
                    <h4 className="font-display font-semibold text-xl mb-2">Congratulations!</h4>
                    <p className="text-muted-foreground">You have all the skills required for this role.</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="glass-card p-12 text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                  <Briefcase className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="font-display font-semibold text-xl mb-2">Select a Target Job</h3>
                <p className="text-muted-foreground">Choose a job category and role to see required skills and resources</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
