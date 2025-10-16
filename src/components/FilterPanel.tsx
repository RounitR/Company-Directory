import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface Filters {
  industry: string;
  location: string;
  size: string;
  foundedYear: string;
}

interface FilterPanelProps {
  filters: Filters;
  onFilterChange: (key: keyof Filters, value: string) => void;
  onClearFilters: () => void;
  activeFilterCount: number;
  filterOptions?: {
    industries: string[];
    locations: string[];
    sizes: string[];
    foundedYears: number[];
  };
}

// Default fallback options
const defaultIndustries = ["All Industries", "Technology", "Finance", "Healthcare", "E-commerce", "Education", "Manufacturing"];
const defaultLocations = ["All Locations", "San Francisco", "New York", "London", "Berlin", "Tokyo", "Remote"];
const defaultSizes = ["All Sizes", "1-10", "11-50", "51-200", "201-500", "500+"];
const defaultYears = ["All Years", "2020-2024", "2015-2019", "2010-2014", "2000-2009", "Before 2000"];

export const FilterPanel = ({ filters, onFilterChange, onClearFilters, activeFilterCount, filterOptions }: FilterPanelProps) => {
  // Use API data if available, otherwise fall back to defaults
  const industries = filterOptions ? ["All Industries", ...filterOptions.industries] : defaultIndustries;
  const locations = filterOptions ? ["All Locations", ...filterOptions.locations] : defaultLocations;
  const sizes = filterOptions ? ["All Sizes", ...filterOptions.sizes] : defaultSizes;
  const years = filterOptions ? ["All Years", ...filterOptions.foundedYears.map(year => year.toString())] : defaultYears;
  return (
    <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-card-foreground">Filters</h2>
        {activeFilterCount > 0 && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClearFilters}
            className="text-muted-foreground hover:text-destructive"
          >
            Clear All
            <X className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-card-foreground">Industry</label>
          <Select value={filters.industry} onValueChange={(value) => onFilterChange("industry", value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((industry) => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-card-foreground">Location</label>
          <Select value={filters.location} onValueChange={(value) => onFilterChange("location", value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((location) => (
                <SelectItem key={location} value={location}>
                  {location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-card-foreground">Company Size</label>
          <Select value={filters.size} onValueChange={(value) => onFilterChange("size", value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              {sizes.map((size) => (
                <SelectItem key={size} value={size}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-card-foreground">Founded Year</label>
          <Select value={filters.foundedYear} onValueChange={(value) => onFilterChange("foundedYear", value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select year range" />
            </SelectTrigger>
            <SelectContent>
              {years.map((year) => (
                <SelectItem key={year} value={year}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active Filters */}
      {activeFilterCount > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {filters.industry !== "All Industries" && (
            <Badge variant="secondary" className="gap-1">
              {filters.industry}
              <button onClick={() => onFilterChange("industry", "All Industries")} className="ml-1 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
          {filters.location !== "All Locations" && (
            <Badge variant="secondary" className="gap-1">
              {filters.location}
              <button onClick={() => onFilterChange("location", "All Locations")} className="ml-1 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
          {filters.size !== "All Sizes" && (
            <Badge variant="secondary" className="gap-1">
              {filters.size}
              <button onClick={() => onFilterChange("size", "All Sizes")} className="ml-1 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
          {filters.foundedYear !== "All Years" && (
            <Badge variant="secondary" className="gap-1">
              {filters.foundedYear}
              <button onClick={() => onFilterChange("foundedYear", "All Years")} className="ml-1 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
};
