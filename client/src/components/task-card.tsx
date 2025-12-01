import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type Task, CATEGORY_COLORS, PRIORITY_COLORS } from "@shared/schema";
import { Pencil, Trash2, Calendar, ChevronDown, ChevronUp, Repeat2, GripVertical } from "lucide-react";
import { format, isPast, isToday } from "date-fns";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string, completed: boolean) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  isDragging?: boolean;
}

export function TaskCard({ task, onToggleComplete, onEdit, onDelete, isDragging }: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const categoryColors = CATEGORY_COLORS[task.category];
  const priorityColors = PRIORITY_COLORS[task.priority];

  const isOverdue = task.dueDate && !task.completed && isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate));
  const isDueToday = task.dueDate && isToday(new Date(task.dueDate));

  const hasLongDescription = task.description && task.description.length > 100;

  return (
    <Card 
      className={cn(
        "group transition-all duration-200 hover-elevate",
        "border-l-4",
        isOverdue ? "border-red-500 bg-red-50/50 dark:bg-red-950/20" : categoryColors.border,
        task.completed && "opacity-60",
        isDragging && "opacity-50 bg-muted"
      )}
      draggable
      data-testid={`task-card-${task.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-2 sm:gap-3">
          <div className="cursor-grab active:cursor-grabbing text-muted-foreground mt-1 opacity-0 sm:group-hover:opacity-100 transition-opacity flex-shrink-0" data-testid={`drag-handle-${task.id}`}>
            <GripVertical className="h-4 w-4" />
          </div>
          <Checkbox
            checked={task.completed}
            onCheckedChange={(checked) => onToggleComplete(task.id, checked as boolean)}
            className="mt-1 flex-shrink-0"
            data-testid={`checkbox-task-${task.id}`}
          />
          
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 
                className={cn(
                  "text-base font-medium leading-tight",
                  task.completed && "line-through text-muted-foreground"
                )}
                data-testid={`text-task-title-${task.id}`}
              >
                {task.title}
              </h3>
            </div>

            {task.description && (
              <div className="mt-1.5">
                <p 
                  className={cn(
                    "text-sm text-muted-foreground leading-relaxed",
                    !isExpanded && hasLongDescription && "line-clamp-2"
                  )}
                  data-testid={`text-task-description-${task.id}`}
                >
                  {task.description}
                </p>
                {hasLongDescription && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="h-6 px-1 text-xs text-muted-foreground mt-1"
                    data-testid={`button-expand-${task.id}`}
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-3 w-3 mr-1" />
                        Show less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3 w-3 mr-1" />
                        Show more
                      </>
                    )}
                  </Button>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 mt-3">
              <Badge 
                variant="secondary" 
                className={cn("text-xs font-medium", categoryColors.bg, categoryColors.text)}
                data-testid={`badge-category-${task.id}`}
              >
                {task.category}
              </Badge>
              
              <Badge 
                variant="secondary" 
                className={cn("text-xs font-medium", priorityColors.bg, priorityColors.text)}
                data-testid={`badge-priority-${task.id}`}
              >
                {task.priority}
              </Badge>

              {task.dueDate && (
                <Badge 
                  variant="secondary" 
                  className={cn(
                    "text-xs font-medium gap-1",
                    isOverdue && "bg-red-500/10 text-red-600 dark:text-red-400",
                    isDueToday && !task.completed && "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  )}
                  data-testid={`badge-due-date-${task.id}`}
                >
                  <Calendar className="h-3 w-3" />
                  {isOverdue ? "Overdue" : isDueToday ? "Today" : format(new Date(task.dueDate), "MMM d")}
                </Badge>
              )}

              {task.recurrence && task.recurrence !== "none" && (
                <Badge 
                  variant="secondary" 
                  className="text-xs font-medium gap-1"
                  data-testid={`badge-recurrence-${task.id}`}
                >
                  <Repeat2 className="h-3 w-3" />
                  {task.recurrence.charAt(0).toUpperCase() + task.recurrence.slice(1)}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex-shrink-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(task)}
              className="h-8 w-8"
              data-testid={`button-edit-${task.id}`}
            >
              <Pencil className="h-4 w-4" />
              <span className="sr-only">Edit task</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(task)}
              className="h-8 w-8 text-destructive hover:text-destructive"
              data-testid={`button-delete-${task.id}`}
            >
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete task</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
