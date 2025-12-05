import { useState, useEffect, useMemo } from "react";
import { ArrowLeft, CheckCircle, Circle, BookOpen, ExternalLink, Trophy } from "lucide-react";
import { generateRoadmap, getResourcesForSkill } from "@/data/jobsData";

interface RoadmapPageProps {
  missingSkills: string[];
  onBack: () => void;
}

interface TaskProgress {
  [skillTask: string]: boolean;
}

const RoadmapPage = ({ missingSkills, onBack }: RoadmapPageProps) => {
  const [taskProgress, setTaskProgress] = useState<TaskProgress>({});
  
  const roadmap = useMemo(() => generateRoadmap(missingSkills), [missingSkills]);

  useEffect(() => {
    const saved = localStorage.getItem("skils_roadmap_progress");
    if (saved) {
      setTaskProgress(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("skils_roadmap_progress", JSON.stringify(taskProgress));
  }, [taskProgress]);

  const toggleTask = (skill: string, taskIndex: number) => {
    const key = `${skill}-${taskIndex}`;
    setTaskProgress(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const totalTasks = roadmap.reduce((acc, week) => 
    acc + week.skills.reduce((a, s) => a + s.tasks.length, 0), 0);
  
  const completedTasks = Object.values(taskProgress).filter(Boolean).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen gradient-bg">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[600px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 glass-card border-0 border-b rounded-none">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="btn-secondary flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Progress</p>
              <p className="font-display font-bold text-primary">{progressPercent}%</p>
            </div>
            <div className="w-32 h-3 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="mb-8 animate-fade-in-up">
          <h2 className="text-3xl font-display font-bold mb-2">Your Learning Roadmap</h2>
          <p className="text-muted-foreground">
            {missingSkills.length} skills to master • {totalTasks} tasks total
          </p>
        </div>

        {progressPercent === 100 && (
          <div className="glass-card p-6 mb-8 border-success/30 bg-success/10 animate-scale-in">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-success" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-success">Congratulations!</h3>
                <p className="text-muted-foreground">You've completed all tasks in your roadmap!</p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-8">
          {roadmap.map((week, weekIndex) => (
            <div
              key={week.week}
              className="animate-fade-in-up"
              style={{ animationDelay: `${weekIndex * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-display font-bold">
                  W{week.week}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">Week {week.week}</h3>
                  <p className="text-sm text-muted-foreground">
                    {week.skills.map(s => s.skill).join(", ")}
                  </p>
                </div>
              </div>

              <div className="ml-6 border-l-2 border-glass-border pl-6 space-y-6">
                {week.skills.map(({ skill, tasks }) => {
                  const resources = getResourcesForSkill(skill);
                  const skillCompleted = tasks.every((_, i) => taskProgress[`${skill}-${i}`]);
                  
                  return (
                    <div key={skill} className="glass-card p-5">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <BookOpen className={`w-5 h-5 ${skillCompleted ? "text-success" : "text-primary"}`} />
                          <h4 className={`font-semibold text-lg ${skillCompleted ? "text-success" : ""}`}>
                            {skill}
                            {skillCompleted && <span className="ml-2 text-xs bg-success/20 text-success px-2 py-1 rounded-full">Complete</span>}
                          </h4>
                        </div>
                      </div>

                      <div className="space-y-3 mb-4">
                        {tasks.map((task, taskIndex) => {
                          const isCompleted = taskProgress[`${skill}-${taskIndex}`];
                          return (
                            <button
                              key={taskIndex}
                              onClick={() => toggleTask(skill, taskIndex)}
                              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left ${
                                isCompleted 
                                  ? "bg-success/10 border border-success/30" 
                                  : "bg-muted/50 hover:bg-muted border border-transparent"
                              }`}
                            >
                              {isCompleted ? (
                                <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                              ) : (
                                <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                              )}
                              <span className={isCompleted ? "line-through text-muted-foreground" : ""}>
                                {task}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="pt-4 border-t border-glass-border">
                        <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Recommended Resources</p>
                        <div className="flex flex-wrap gap-2">
                          {resources.slice(0, 3).map((resource, i) => (
                            <a
                              key={i}
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs bg-muted hover:bg-muted/80 px-3 py-1.5 rounded-full transition-colors group"
                            >
                              <ExternalLink className="w-3 h-3 group-hover:text-primary" />
                              {resource.platform}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default RoadmapPage;
