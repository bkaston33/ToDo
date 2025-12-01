import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { type InsertTask } from "@shared/schema";

interface QuickAddProps {
  onAdd: (data: InsertTask) => void;
  isPending?: boolean;
}

export function QuickAdd({ onAdd, isPending }: QuickAddProps) {
  const [title, setTitle] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      description: null,
      category: "Other",
      priority: "Medium",
      completed: false,
      dueDate: null,
    });

    setTitle("");
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isPending) {
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <Card 
      className="overflow-hidden border-l-4 border-primary/50 bg-gradient-to-r from-primary/5 to-transparent"
      data-testid="quick-add-card"
    >
      <form onSubmit={handleSubmit} className="p-4">
        <div className="flex gap-2">
          <Input
            placeholder="Quick add a task... (Press Enter)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isPending}
            className="flex-1"
            data-testid="input-quick-add"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!title.trim() || isPending}
            data-testid="button-quick-add"
          >
            <Plus className="h-4 w-4" />
            <span className="sr-only">Add task</span>
          </Button>
        </div>

        {showSuccess && (
          <div className="mt-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium animate-in fade-in" data-testid="quick-add-success">
            ✓ Task added successfully!
          </div>
        )}
      </form>
    </Card>
  );
}
