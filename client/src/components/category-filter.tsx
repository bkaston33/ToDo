import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CATEGORIES, CATEGORY_COLORS, type Category, type Task } from "@shared/schema";
import { X } from "lucide-react";

interface CategoryFilterProps {
  tasks: Task[];
  activeCategory: Category | null;
  onCategoryChange: (category: Category | null) => void;
}

export function CategoryFilter({ tasks, activeCategory, onCategoryChange }: CategoryFilterProps) {
  const getCategoryCount = (category: Category) => {
    return tasks.filter((t) => t.category === category).length;
  };

  return (
    <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2" data-testid="category-filter">
      <Button
        variant={activeCategory === null ? "default" : "outline"}
        size="sm"
        onClick={() => onCategoryChange(null)}
        className="gap-1.5"
        data-testid="button-filter-all"
      >
        All
        <Badge variant="secondary" className="ml-1 h-5 min-w-5 px-1.5 text-xs">
          {tasks.length}
        </Badge>
      </Button>
      
      {CATEGORIES.map((category) => {
        const count = getCategoryCount(category);
        const colors = CATEGORY_COLORS[category];
        const isActive = activeCategory === category;
        
        return (
          <Button
            key={category}
            variant={isActive ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(isActive ? null : category)}
            className={`gap-1.5 ${!isActive ? colors.text : ""}`}
            data-testid={`button-filter-${category.toLowerCase()}`}
          >
            <div className={`h-2 w-2 rounded-full ${isActive ? "bg-primary-foreground" : colors.dot}`} />
            {category}
            <Badge 
              variant="secondary" 
              className={`ml-1 h-5 min-w-5 px-1.5 text-xs ${isActive ? "bg-primary-foreground/20 text-primary-foreground" : ""}`}
            >
              {count}
            </Badge>
          </Button>
        );
      })}

      {activeCategory && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onCategoryChange(null)}
          className="gap-1 text-muted-foreground"
          data-testid="button-clear-filter"
        >
          <X className="h-3.5 w-3.5" />
          Clear
        </Button>
      )}
    </div>
  );
}
