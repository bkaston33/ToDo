import { type Task, CATEGORIES, CATEGORY_COLORS, type Category } from "@shared/schema";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { CircularProgress } from "@/components/circular-progress";
import { CheckCircle2, Calendar } from "lucide-react";

interface ProgressDashboardProps {
  tasks: Task[];
}

export function ProgressDashboard({ tasks }: ProgressDashboardProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const overallProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const todayTasks = tasks.filter((t) => {
    const taskDate = new Date(t.createdAt);
    taskDate.setHours(0, 0, 0, 0);
    return taskDate.getTime() === today.getTime();
  });
  const todayCompleted = todayTasks.filter((t) => t.completed).length;

  const getCategoryStats = (category: Category) => {
    const categoryTasks = tasks.filter((t) => t.category === category);
    const completed = categoryTasks.filter((t) => t.completed).length;
    const total = categoryTasks.length;
    const progress = total > 0 ? (completed / total) * 100 : 0;
    return { completed, total, progress };
  };

  return (
    <div className="space-y-6" data-testid="progress-dashboard">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight" data-testid="progress-title">
          Your Progress
        </h1>
        <p className="text-muted-foreground">
          Track your productivity and task completion
        </p>
      </div>

      {/* Overall Progress and Today's Stats */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Circular Progress with Gradient */}
        <Card className="lg:col-span-1 flex items-center justify-center py-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <div data-testid="overall-progress-ring">
            <CircularProgress percentage={overallProgress} size={140} strokeWidth={12} />
          </div>
        </Card>

        {/* Today's Stats */}
        <div className="lg:col-span-2 grid gap-4 sm:grid-cols-2">
          <Card className="p-6 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 border-emerald-500/20 hover-elevate">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Today's Completed</p>
                <p className="text-3xl font-bold mt-1" data-testid="today-completed-count">
                  {todayCompleted}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {todayTasks.length} task{todayTasks.length !== 1 ? 's' : ''} for today
            </p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-500/5 to-blue-500/10 border-blue-500/20 hover-elevate">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Progress</p>
                <p className="text-3xl font-bold mt-1" data-testid="total-progress-percentage">
                  {Math.round(overallProgress)}%
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20">
                <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {completedTasks} of {totalTasks} tasks completed
            </p>
          </Card>
        </div>
      </div>

      {/* Category Progress Bars */}
      <Card className="p-6 bg-gradient-to-br from-background to-muted/50 border-muted">
        <h2 className="text-lg font-semibold mb-4">Progress by Category</h2>
        <div className="space-y-4">
          {CATEGORIES.map((category) => {
            const stats = getCategoryStats(category);
            const colors = CATEGORY_COLORS[category];
            
            if (stats.total === 0) return null;

            return (
              <div key={category} className="space-y-2" data-testid={`category-stat-${category.toLowerCase()}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`h-3 w-3 rounded-full ${colors.dot}`} />
                    <span className="font-medium text-sm">{category}</span>
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {stats.completed}/{stats.total}
                  </span>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full bg-muted">
                  <Progress 
                    value={stats.progress}
                    className="h-2"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {Math.round(stats.progress)}% complete
                </p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
