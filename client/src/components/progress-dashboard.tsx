import { type Task, CATEGORIES, CATEGORY_COLORS, type Category } from "@shared/schema";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { CircularProgress } from "@/components/circular-progress";
import { AlertCircle, Calendar } from "lucide-react";
import { isToday, isPast } from "date-fns";

interface ProgressDashboardProps {
  tasks: Task[];
}

export function ProgressDashboard({ tasks }: ProgressDashboardProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const overallProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  // Overdue and Due Today tracking
  const overdueTasks = tasks.filter((t) => t.dueDate && isPast(new Date(t.dueDate)) && !isToday(new Date(t.dueDate)));
  const overdueComplete = overdueTasks.filter((t) => t.completed).length;
  const overdueRemaining = overdueTasks.length - overdueComplete;

  const dueTodayTasks = tasks.filter((t) => t.dueDate && isToday(new Date(t.dueDate)));
  const dueTodayComplete = dueTodayTasks.filter((t) => t.completed).length;
  const dueTodayRemaining = dueTodayTasks.length - dueTodayComplete;

  const pendingTasks = tasks.filter((t) => !t.dueDate || (t.dueDate && !isPast(new Date(t.dueDate)) && !isToday(new Date(t.dueDate))));
  const pendingComplete = pendingTasks.filter((t) => t.completed).length;
  const pendingRemaining = pendingTasks.length - pendingComplete;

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

        {/* Urgent Attention: Overdue and Due Today */}
        <Card className="lg:col-span-2 p-6 bg-gradient-to-br from-amber-500/5 to-amber-500/10 border-amber-500/20 hover-elevate">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                  Overdue
                </p>
                <p className="text-2xl font-bold mt-1" data-testid="overdue-percentage">
                  {overdueTasks.length > 0 ? Math.round((overdueComplete / overdueTasks.length) * 100) : 0}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">
                  {overdueComplete}/{overdueTasks.length} complete
                </p>
              </div>
            </div>

            <div className="flex items-start justify-between pt-2 border-t border-border">
              <div>
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  Due Today
                </p>
                <p className="text-2xl font-bold mt-1" data-testid="due-today-percentage">
                  {dueTodayTasks.length > 0 ? Math.round((dueTodayComplete / dueTodayTasks.length) * 100) : 0}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">
                  {dueTodayComplete}/{dueTodayTasks.length} complete
                </p>
              </div>
            </div>

            <div className="flex items-start justify-between pt-2 border-t border-border">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold mt-1" data-testid="pending-percentage">
                  {pendingTasks.length > 0 ? Math.round((pendingComplete / pendingTasks.length) * 100) : 0}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">
                  {pendingComplete}/{pendingTasks.length} complete
                </p>
              </div>
            </div>
          </div>
        </Card>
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
