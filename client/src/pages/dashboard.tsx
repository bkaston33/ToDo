import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { type Task, type Category, type InsertTask, type UpdateTask } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { ThemeToggle } from "@/components/theme-toggle";
import { ProgressDashboard } from "@/components/progress-dashboard";
import { StatsPanel } from "@/components/stats-panel";
import { CategoryFilter } from "@/components/category-filter";
import { TaskForm } from "@/components/task-form";
import { TaskList } from "@/components/task-list";
import { EditTaskDialog } from "@/components/edit-task-dialog";
import { DeleteConfirmDialog } from "@/components/delete-confirm-dialog";
import { CheckCircle2 } from "lucide-react";

export default function Dashboard() {
  const { toast } = useToast();
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const createTaskMutation = useMutation({
    mutationFn: (data: InsertTask) => apiRequest("POST", "/api/tasks", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Task created",
        description: "Your task has been added successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create task. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTask }) =>
      apiRequest("PATCH", `/api/tasks/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setEditingTask(null);
      toast({
        title: "Task updated",
        description: "Your task has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update task. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/tasks/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setDeletingTask(null);
      toast({
        title: "Task deleted",
        description: "Your task has been deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete task. Please try again.",
        variant: "destructive",
      });
    },
  });

  const toggleCompleteMutation = useMutation({
    mutationFn: ({ id, completed }: { id: string; completed: boolean }) =>
      apiRequest("PATCH", `/api/tasks/${id}`, { completed }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      if (variables.completed) {
        toast({
          title: "Great job!",
          description: "Task marked as complete.",
        });
      }
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update task. Please try again.",
        variant: "destructive",
      });
    },
  });

  const filteredTasks = activeCategory
    ? tasks.filter((t) => t.category === activeCategory)
    : tasks;

  const handleCreateTask = (data: InsertTask) => {
    createTaskMutation.mutate(data);
  };

  const handleEditTask = (id: string, data: UpdateTask) => {
    updateTaskMutation.mutate({ id, data });
  };

  const handleDeleteTask = (id: string) => {
    deleteTaskMutation.mutate(id);
  };

  const handleToggleComplete = (id: string, completed: boolean) => {
    toggleCompleteMutation.mutate({ id, completed });
  };

  return (
    <div className="min-h-screen bg-background" data-testid="dashboard-page">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight" data-testid="text-app-title">
              TaskFlow
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 md:px-6 lg:px-8">
        <ProgressDashboard tasks={tasks} />

        <div className="grid gap-8 lg:grid-cols-3 mt-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-1">My Tasks</h2>
              <p className="text-muted-foreground">
                Organize your work and stay productive
              </p>
            </div>

            <CategoryFilter
              tasks={tasks}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            <TaskForm
              onSubmit={handleCreateTask}
              isPending={createTaskMutation.isPending}
            />

            <TaskList
              tasks={filteredTasks}
              isLoading={isLoading}
              hasFilter={activeCategory !== null}
              onToggleComplete={handleToggleComplete}
              onEdit={setEditingTask}
              onDelete={setDeletingTask}
            />
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <StatsPanel tasks={tasks} />
          </aside>
        </div>
      </main>

      <EditTaskDialog
        task={editingTask}
        open={editingTask !== null}
        onOpenChange={(open) => !open && setEditingTask(null)}
        onSubmit={handleEditTask}
        isPending={updateTaskMutation.isPending}
      />

      <DeleteConfirmDialog
        task={deletingTask}
        open={deletingTask !== null}
        onOpenChange={(open) => !open && setDeletingTask(null)}
        onConfirm={handleDeleteTask}
        isPending={deleteTaskMutation.isPending}
      />
    </div>
  );
}
