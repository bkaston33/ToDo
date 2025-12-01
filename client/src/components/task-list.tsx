import { type Task } from "@shared/schema";
import { TaskCard } from "@/components/task-card";
import { EmptyState } from "@/components/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { isToday, isPast } from "date-fns";
import { useState } from "react";

interface TaskListProps {
  tasks: Task[];
  isLoading?: boolean;
  hasFilter?: boolean;
  onToggleComplete: (id: string, completed: boolean) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onReorder?: (taskIds: string[]) => void;
  onAddTask?: () => void;
}

function TaskSkeleton() {
  return (
    <Card className="border-l-4 border-muted">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Skeleton className="h-5 w-5 rounded-md mt-1" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <div className="flex gap-2">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function TaskList({ 
  tasks, 
  isLoading, 
  hasFilter,
  onToggleComplete, 
  onEdit, 
  onDelete,
  onReorder,
  onAddTask 
}: TaskListProps) {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  if (isLoading) {
    return (
      <div className="space-y-3" data-testid="task-list-loading">
        <TaskSkeleton />
        <TaskSkeleton />
        <TaskSkeleton />
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <EmptyState 
        type={hasFilter ? "no-results" : "no-tasks"} 
        onAddTask={onAddTask}
      />
    );
  }

  const sortTasksByCompletion = (tasksToSort: Task[]) => {
    return [...tasksToSort].sort((a, b) => {
      if (a.completed === b.completed) return 0;
      return a.completed ? 1 : -1;
    });
  };

  const overdueTasks = sortTasksByCompletion(
    tasks.filter((t) => t.dueDate && isPast(new Date(t.dueDate)) && !isToday(new Date(t.dueDate)))
  );
  const dueTodayTasks = sortTasksByCompletion(
    tasks.filter((t) => t.dueDate && isToday(new Date(t.dueDate)))
  );
  const otherPendingTasks = sortTasksByCompletion(
    tasks.filter((t) => !t.dueDate || (t.dueDate && !isPast(new Date(t.dueDate)) && !isToday(new Date(t.dueDate))))
  );

  const activeTasksExist = overdueTasks.length > 0 || dueTodayTasks.length > 0 || otherPendingTasks.length > 0;

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const allTaskIds = [
      ...overdueTasks,
      ...dueTodayTasks,
      ...otherPendingTasks
    ].map(t => t.id);
    
    if (draggedTaskId && onReorder) {
      onReorder(allTaskIds);
    }
    setDraggedTaskId(null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  return (
    <div className="space-y-6" data-testid="task-list" onDragOver={handleDragOver} onDrop={handleDrop}>
      {overdueTasks.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-red-600 dark:text-red-400 uppercase tracking-wide">
            Overdue ({overdueTasks.length})
          </h2>
          <div className="space-y-3">
            {overdueTasks.map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={(e) => handleDragStart(e, task.id)}
                onDragEnd={handleDragEnd}
              >
                <TaskCard
                  task={task}
                  onToggleComplete={onToggleComplete}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  isDragging={draggedTaskId === task.id}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {dueTodayTasks.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wide">
            Due Today ({dueTodayTasks.length})
          </h2>
          <div className="space-y-3">
            {dueTodayTasks.map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={(e) => handleDragStart(e, task.id)}
                onDragEnd={handleDragEnd}
              >
                <TaskCard
                  task={task}
                  onToggleComplete={onToggleComplete}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  isDragging={draggedTaskId === task.id}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {otherPendingTasks.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Pending ({otherPendingTasks.length})
          </h2>
          <div className="space-y-3">
            {otherPendingTasks.map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={(e) => handleDragStart(e, task.id)}
                onDragEnd={handleDragEnd}
              >
                <TaskCard
                  task={task}
                  onToggleComplete={onToggleComplete}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  isDragging={draggedTaskId === task.id}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {!activeTasksExist && (
        <EmptyState 
          type={hasFilter ? "no-results" : "no-tasks"} 
          onAddTask={onAddTask}
        />
      )}
    </div>
  );
}
