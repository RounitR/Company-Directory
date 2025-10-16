import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CompanyCard } from "@/components/CompanyCard";
import { FilterPanel, Filters } from "@/components/FilterPanel";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { fetchCompanies, getFilterOptions, type Company, type CompaniesQueryParams } from "@/lib/api";
import { useDebounce } from "@/hooks/use-debounce";

const ITEMS_PER_PAGE = 9;

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("name-asc");
  const [filters, setFilters] = useState<Filters>({
    industry: "All Industries",
    location: "All Locations",
    size: "All Sizes",
    foundedYear: "All Years",
  });

  // Debounce search query to avoid excessive API calls
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  
  // Track if search is being debounced
  const isSearching = searchQuery !== debouncedSearchQuery;

  // Build query parameters for API
  const queryParams = useMemo((): CompaniesQueryParams => {
    const params: CompaniesQueryParams = {
      page: currentPage,
      limit: ITEMS_PER_PAGE,
    };

    // Add search (using debounced value)
    if (debouncedSearchQuery.trim()) {
      params.search = debouncedSearchQuery.trim();
    }

    // Add filters
    if (filters.industry !== "All Industries") {
      params.industry = filters.industry;
    }
    if (filters.location !== "All Locations") {
      params.location = filters.location;
    }
    if (filters.size !== "All Sizes") {
      params.size = filters.size;
    }
    if (filters.foundedYear !== "All Years") {
      // Convert year range to specific year for API
      if (filters.foundedYear === "Before 2000") {
        // For "Before 2000", we'll handle this in the API
        params.foundedYear = "Before 2000";
      } else {
        // For specific years like "2010" or year ranges, extract the first year
        const year = filters.foundedYear.split("-")[0];
        if (year && !isNaN(parseInt(year))) {
          params.foundedYear = year;
        }
      }
    }

    // Add sorting
    const [field, order] = sortBy.split("-");
    if (field === "name") {
      params.sortBy = "name";
      params.sortOrder = order as "asc" | "desc";
    } else if (field === "year") {
      params.sortBy = "founded";
      params.sortOrder = order === "newest" ? "desc" : "asc";
    }

    return params;
  }, [debouncedSearchQuery, filters, sortBy, currentPage]);

  // Fetch companies data
  const {
    data: companiesResponse,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["companies", queryParams],
    queryFn: () => fetchCompanies(queryParams),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: 2, // Retry failed requests up to 2 times
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
  });

  // Fetch filter options
  const { data: filterOptions } = useQuery({
    queryKey: ["filterOptions"],
    queryFn: getFilterOptions,
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      industry: "All Industries",
      location: "All Locations",
      size: "All Sizes",
      foundedYear: "All Years",
    });
    setSearchQuery("");
    setCurrentPage(1);
  };

  const activeFilterCount = useMemo(() => {
    return Object.values(filters).filter((value) => !value.startsWith("All")).length;
  }, [filters]);

  // Extract data from API response
  const companies = companiesResponse?.data || [];
  const totalCompanies = companiesResponse?.total || 0;
  const totalPages = Math.ceil(totalCompanies / ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Companies Directory
                </h1>
                <p className="text-muted-foreground mt-1">
                  Discover and explore top companies by industry, location, and size
                </p>
              </div>
            </div>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by company name..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-12 h-12 text-base"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Filters */}
        <FilterPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          activeFilterCount={activeFilterCount}
          filterOptions={filterOptions}
        />

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-lg font-medium text-foreground">
              {isLoading || isSearching ? (
                isSearching ? "Searching..." : "Loading companies..."
              ) : isError ? (
                "Error loading companies"
              ) : (
                `${companies.length} of ${totalCompanies} ${totalCompanies === 1 ? "company" : "companies"} found`
              )}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                <SelectItem value="year-newest">Newest First</SelectItem>
                <SelectItem value="year-oldest">Oldest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Companies Grid */}
        {isLoading || isSearching ? (
          <LoadingSkeleton />
        ) : isError ? (
          <div className="text-center py-12">
            <p className="text-lg font-medium text-destructive mb-2">
              Failed to load companies
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              {error?.message || "An unexpected error occurred"}
            </p>
            <Button 
              onClick={() => refetch()} 
              variant="outline"
            >
              Try Again
            </Button>
          </div>
        ) : companies.length === 0 ? (
          <EmptyState onClearFilters={handleClearFilters} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            {companies.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, i) => {
                const page = i + 1;
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                  return (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="icon"
                      onClick={() => setCurrentPage(page)}
                      className="w-10"
                    >
                      {page}
                    </Button>
                  );
                } else if (page === currentPage - 2 || page === currentPage + 2) {
                  return <span key={page} className="px-2 flex items-center">...</span>;
                }
                return null;
              })}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
          <p>&copy; 2024 Companies Directory. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
