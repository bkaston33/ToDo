import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { type Task } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { TaskCard } from "@/components/task-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { RotateCcw } from "lucide-react";

interface ArchiveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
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

export function ArchiveDialog({ open, onOpenChange }: ArchiveDialogProps) {
  const { toast } = useToast();
  const [unarchivingId, setUnarchivingId] = useState<string | null>(null);

  const { data: archivedTasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks/archived/all"],
    enabled: open,
  });

  const unarchiveMutation = useMutation({
    mutationFn: (id: string) => apiRequest("POST", `/api/tasks/${id}/unarchive`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tasks/archived/all"] });
      setUnarchivingId(null);
      toast({
        title: "Task restored",
        description: "Your task has been moved back to active tasks.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to restore task. Please try again.",
        variant: "destructive",
      });
      setUnarchivingId(null);
    },
  });

  const handleUnarchive = (id: string) => {
    setUnarchivingId(id);
    unarchiveMutation.mutate(id);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto" data-testid="dialog-archive">
        <DialogHeader>
          <DialogTitle>Archived Tasks</DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="space-y-3">
            <TaskSkeleton />
            <TaskSkeleton />
          </div>
        ) : archivedTasks.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-2">No archived tasks yet</p>
            <p className="text-sm text-muted-foreground">
              Completed tasks from previous days will appear here
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {archivedTasks.map((task) => (
              <div key={task.id} className="flex gap-2 items-start">
                <div className="flex-1 min-w-0">
                  <TaskCard
                    task={task}
                    onToggleComplete={() => {}}
                    onEdit={() => {}}
                    onDelete={() => {}}
                  />
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUnarchive(task.id)}
                  disabled={unarchivingId === task.id}
                  className="flex-shrink-0"
                  data-testid={`button-unarchive-${task.id}`}
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Restore
                </Button>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
