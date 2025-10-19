// API Types and Interfaces
export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  location: string;
  size: string;
  founded: number;
  website: string;
  description?: string;
}

export interface Filters {
  industry: string;
  location: string;
  size: string;
  foundedYear: string;
}

export interface ApiResponse<T> {
  data: T;
  total?: number;
  page?: number;
  limit?: number;
}

export interface CompaniesQueryParams {
  search?: string;
  industry?: string;
  location?: string;
  size?: string;
  foundedYear?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// Environment detection
const isDevelopment = import.meta.env.DEV;
const API_BASE_URL = isDevelopment 
  ? 'http://localhost:3001' 
  : window.location.origin;

// Helper function to build query string
function buildQueryString(params: Record<string, string | number | boolean>): string {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  
  return searchParams.toString();
}

// Development API (JSON Server)
async function fetchFromJsonServer(params: CompaniesQueryParams): Promise<ApiResponse<Company[]>> {
  const queryParams: Record<string, string | number> = {};
  
  // Handle search
  if (params.search) {
    queryParams.q = params.search;
  }
  
  // Handle filters
  if (params.industry) queryParams.industry = params.industry;
  if (params.location) queryParams.location = params.location;
  if (params.size) queryParams.size = params.size;
  if (params.foundedYear) queryParams.founded = params.foundedYear;
  
  // Handle sorting
  if (params.sortBy) {
    queryParams._sort = params.sortBy;
    queryParams._order = params.sortOrder || 'asc';
  }
  
  // Handle pagination
  if (params.page && params.limit) {
    queryParams._page = params.page;
    queryParams._limit = params.limit;
  } else if (params.limit) {
    queryParams._limit = params.limit;
  }
  
  const queryString = buildQueryString(queryParams);
  const url = `${API_BASE_URL}/companies${queryString ? `?${queryString}` : ''}`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }
  
  const data = await response.json();
  
  // Convert IDs to strings for consistency
  const companiesWithStringIds = data.map((company: Company & { id: string | number }) => ({
    ...company,
    id: company.id.toString()
  }));
  
  // JSON Server returns total count in X-Total-Count header
  let total = response.headers.get("X-Total-Count");

  // If X-Total-Count header is missing, fetch total count separately
  if (!total && (params.page || params.limit)) {
    try {
      const totalQueryParams = { ...queryParams };
      delete totalQueryParams._page;
      delete totalQueryParams._limit;
      const totalQueryString = buildQueryString(totalQueryParams);
      const totalUrl = `${API_BASE_URL}/companies${
        totalQueryString ? `?${totalQueryString}` : ""
      }`;
      const totalResponse = await fetch(totalUrl);
      if (totalResponse.ok) {
        const totalData = await totalResponse.json();
        total = totalData.length.toString();
      }
    } catch (error) {
      console.warn("Failed to fetch total count:", error);
    }
  }
  
  return {
    data: companiesWithStringIds,
    total: total ? parseInt(total, 10) : companiesWithStringIds.length,
    page: params.page,
    limit: params.limit
  };
}

// Production API (Static JSON)
async function fetchFromStaticJson(params: CompaniesQueryParams): Promise<ApiResponse<Company[]>> {
  const response = await fetch('/companies.json');
  if (!response.ok) {
    throw new Error(`Failed to fetch companies data: ${response.status} ${response.statusText}`);
  }
  
  const jsonData = await response.json();
  let companies: (Company & { id: string | number })[] = jsonData.companies || jsonData;
  
  // Convert IDs to strings for consistency
  companies = companies.map(company => ({
    ...company,
    id: company.id.toString()
  }));
  
  // Apply search filter
  if (params.search) {
    const searchTerm = params.search.toLowerCase();
    companies = companies.filter(company => 
      company.name.toLowerCase().includes(searchTerm) ||
      company.industry.toLowerCase().includes(searchTerm) ||
      company.location.toLowerCase().includes(searchTerm) ||
      company.description?.toLowerCase().includes(searchTerm)
    );
  }
  
  // Apply filters
  if (params.industry) {
    companies = companies.filter(company => company.industry === params.industry);
  }
  
  if (params.location) {
    companies = companies.filter(company => company.location === params.location);
  }
  
  if (params.size) {
    companies = companies.filter(company => company.size === params.size);
  }
  
  if (params.foundedYear) {
    const year = parseInt(params.foundedYear, 10);
    companies = companies.filter(company => company.founded === year);
  }
  
  // Apply sorting
  if (params.sortBy) {
    companies.sort((a, b) => {
      const aValue = a[params.sortBy as keyof Company];
      const bValue = b[params.sortBy as keyof Company];
      
      let comparison = 0;
      if (aValue < bValue) comparison = -1;
      if (aValue > bValue) comparison = 1;
      
      // Add stable secondary sort by id
      if (comparison === 0) {
        comparison = a.id.localeCompare(b.id);
      }
      
      return params.sortOrder === 'desc' ? -comparison : comparison;
    });
  } else {
    // Default stable sort by id
    companies.sort((a, b) => a.id.localeCompare(b.id));
  }
  
  const total = companies.length;
  
  // Apply pagination
  if (params.page && params.limit) {
    const startIndex = (params.page - 1) * params.limit;
    const endIndex = startIndex + params.limit;
    companies = companies.slice(startIndex, endIndex);
  } else if (params.limit) {
    companies = companies.slice(0, params.limit);
  }
  
  return {
    data: companies as Company[],
    total,
    page: params.page,
    limit: params.limit
  };
}

// Main API function with dev/prod adapter
export async function fetchCompanies(params: CompaniesQueryParams = {}): Promise<ApiResponse<Company[]>> {
  try {
    // Use static JSON implementation for both dev and prod due to JSON Server sorting issues
    return await fetchFromStaticJson(params);
  } catch (error) {
    console.error('Error fetching companies:', error);
    throw error;
  }
}

// Fetch single company by ID
export async function fetchCompanyById(id: string): Promise<Company> {
  try {
    if (isDevelopment) {
      const response = await fetch(`${API_BASE_URL}/companies/${id}`);
      if (!response.ok) {
        throw new Error(`Company not found: ${response.status} ${response.statusText}`);
      }
      const company = await response.json();
      return {
        ...company,
        id: company.id.toString()
      };
    } else {
      const result = await fetchFromStaticJson({});
      const company = result.data.find(c => c.id === id);
      if (!company) {
        throw new Error(`Company with id ${id} not found`);
      }
      return company;
    }
  } catch (error) {
    console.error('Error fetching company:', error);
    throw error;
  }
}

// Helper functions to get unique filter options
export async function getFilterOptions(): Promise<{
  industries: string[];
  locations: string[];
  sizes: string[];
  foundedYears: number[];
}> {
  try {
    const result = await fetchCompanies({ limit: 1000 }); // Get all companies for filter options
    const companies = result.data;
    
    const industries = [...new Set(companies.map(c => c.industry))].sort();
    const locations = [...new Set(companies.map(c => c.location))].sort();
    const sizes = [...new Set(companies.map(c => c.size))].sort();
    const foundedYears = [...new Set(companies.map(c => c.founded))].sort((a, b) => b - a);
    
    return {
      industries,
      locations,
      sizes,
      foundedYears
    };
  } catch (error) {
    console.error('Error fetching filter options:', error);
    // Return fallback options
    return {
      industries: [],
      locations: [],
      sizes: [],
      foundedYears: []
    };
  }
}

// Types are already exported above