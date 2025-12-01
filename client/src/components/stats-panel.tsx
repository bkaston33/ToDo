import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircularProgress } from "@/components/circular-progress";
import { Progress } from "@/components/ui/progress";
import { type Task, CATEGORIES, CATEGORY_COLORS, type Category } from "@shared/schema";
import { CheckCircle2, Clock, AlertTriangle, TrendingUp } from "lucide-react";

interface StatsPanelProps {
  tasks: Task[];
}

export function StatsPanel({ tasks }: StatsPanelProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const overallProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 7);

  const todayCompleted = tasks.filter((t) => {
    if (!t.completed) return false;
    const taskDate = new Date(t.createdAt);
    taskDate.setHours(0, 0, 0, 0);
    return taskDate.getTime() === today.getTime();
  }).length;

  const weekCompleted = tasks.filter((t) => {
    if (!t.completed) return false;
    const taskDate = new Date(t.createdAt);
    return taskDate >= weekAgo;
  }).length;

  const overdueTasks = tasks.filter((t) => {
    if (t.completed || !t.dueDate) return false;
    return new Date(t.dueDate) < new Date();
  }).length;

  const getCategoryStats = (category: Category) => {
    const categoryTasks = tasks.filter((t) => t.category === category);
    const completed = categoryTasks.filter((t) => t.completed).length;
    const total = categoryTasks.length;
    const progress = total > 0 ? (completed / total) * 100 : 0;
    return { completed, total, progress };
  };

  return (
    <div className="space-y-6" data-testid="stats-panel">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-medium">Overall Progress</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center pb-6">
          <CircularProgress percentage={overallProgress} size={140} strokeWidth={12} />
          <p className="mt-4 text-sm text-muted-foreground">
            {completedTasks} of {totalTasks} tasks completed
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-today-completed">{todayCompleted}</p>
                <p className="text-xs text-muted-foreground">Today</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-week-completed">{weekCompleted}</p>
                <p className="text-xs text-muted-foreground">This Week</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-pending-tasks">{totalTasks - completedTasks}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10">
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="text-overdue-tasks">{overdueTasks}</p>
                <p className="text-xs text-muted-foreground">Overdue</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-medium">Progress by Category</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {CATEGORIES.map((category) => {
            const stats = getCategoryStats(category);
            const colors = CATEGORY_COLORS[category];
            
            return (
              <div key={category} className="space-y-2" data-testid={`category-progress-${category.toLowerCase()}`}>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`h-2.5 w-2.5 rounded-full ${colors.dot}`} />
                    <span className="font-medium">{category}</span>
                  </div>
                  <span className="text-muted-foreground">
                    {stats.completed}/{stats.total}
                  </span>
                </div>
                <Progress 
                  value={stats.progress} 
                  className="h-2"
                />
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
