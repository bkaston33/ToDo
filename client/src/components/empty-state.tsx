import { ClipboardList, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  type: "no-tasks" | "no-results";
  onAddTask?: () => void;
}

export function EmptyState({ type, onAddTask }: EmptyStateProps) {
  if (type === "no-results") {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center" data-testid="empty-state-no-results">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
          <Search className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium mb-2">No tasks found</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          No tasks match your current filter. Try selecting a different category or clear the filter.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center" data-testid="empty-state-no-tasks">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
        <ClipboardList className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-medium mb-2">No tasks yet</h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-6">
        Get started by creating your first task. Stay organized and track your progress!
      </p>
      {onAddTask && (
        <Button onClick={onAddTask} data-testid="button-add-first-task">
          <Plus className="h-4 w-4 mr-2" />
          Add your first task
        </Button>
      )}
    </div>
  );
}
