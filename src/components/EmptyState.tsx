import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onClearFilters: () => void;
}

export const EmptyState = ({ onClearFilters }: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center mb-6">
        <SearchX className="w-12 h-12 text-secondary-foreground" />
      </div>
      <h3 className="text-2xl font-semibold text-foreground mb-2">No companies found</h3>
      <p className="text-muted-foreground text-center max-w-md mb-6">
        We couldn't find any companies matching your search criteria. Try adjusting your filters or search terms.
      </p>
      <Button onClick={onClearFilters} variant="default">
        Clear All Filters
      </Button>
    </div>
  );
};
