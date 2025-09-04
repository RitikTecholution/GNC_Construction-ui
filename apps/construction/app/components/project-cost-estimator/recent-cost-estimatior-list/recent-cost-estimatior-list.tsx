import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { TableWrapper } from "@libs/ui";
import { ColumnDef } from "@tanstack/react-table";
import { recentEstimationsMockData } from "@libs/ui";
import { useNavigate } from 'react-router-dom';

type Site = {
  site: number;
  siteName: string;
  city: string;
  state: string;
  projectManager: string;
  totalCost: string;
};

type TableState = {
  search: string;
  filters: Record<string, string | null>;
  pagination: { pageIndex: number; pageSize: number };
};

type ApiParams = {
  search?: string;
  state?: string;
  city?: string;
  siteName?: string;
  page: number;
  limit: number;
};

// API function to fetch sites data
const fetchSites = async (
  params: ApiParams
): Promise<{ data: Site[]; total: number }> => {
  const searchParams = new URLSearchParams();

  if (params.search) searchParams.append("search", params.search);
  if (params.state) searchParams.append("state", params.state);
  if (params.city) searchParams.append("city", params.city);
  if (params.siteName) searchParams.append("siteName", params.siteName);
  searchParams.append("page", params.page.toString());
  searchParams.append("limit", params.limit.toString());

  const response = await fetch(`/api/sites?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch sites data");
  }

  return { data: [...recentEstimationsMockData], total: 300 };
};

const columns: ColumnDef<Site>[] = [
  { accessorKey: "site", header: "Site" },
  { accessorKey: "siteName", header: "Site Name" },
  { accessorKey: "city", header: "City" },
  { accessorKey: "state", header: "State" },
  { accessorKey: "projectManager", header: "Project Manager" },
  { accessorKey: "totalCost", header: "Total Cost" },
];

// Filter dropdown values
const filters = [
  {
    field: "searchDropdown",
    label: "Search Dropdown",
    options: ["State", "City", "Site Name"],
  },
];

// Table row actions


export default function EstimationsPage() {
  // State to manage table parameters
  const navigate = useNavigate();
  const actions = [
    {
      label: "View",
      className: "text-black bg-transparent px-2 py-1 text-black bg-transparent px-2 py-2 border-gray-900 rounded-lg shadow-sm cursor-pointer dark:hover:bg-gray-700",
      onClick: (row: Site) => {
        console.log("View clicked", row);
        navigate(`/edit/${row.site}`);
        // navigate(`/edit/`)
      },
    },
  ];
  const [tableState, setTableState] = useState<TableState>({
    search: "",
    filters: {},
    pagination: { pageIndex: 0, pageSize: 5 },
  });

  // TanStack Query to fetch data
  const {
    data: queryResult,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["sites", tableState], // Query will refetch when tableState changes
    queryFn: () =>
      fetchSites({
        search: tableState.search,
        state: tableState.filters.state || undefined,
        city: tableState.filters.city || undefined,
        siteName: tableState.filters.siteName || undefined,
        page: tableState.pagination.pageIndex + 1, // API usually expects 1-based page numbers
        limit: tableState.pagination.pageSize,
      }),
    staleTime: 5 * 60 * 1000, // Data stays fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Cache for 10 minutes
    retry: 2, // Retry failed requests twice
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
  });

  const handleTableStateChange = (state: TableState) => {
    console.log("Table state changed:", state);
    setTableState(state); // This will trigger a new API call
  };

  // Handle loading state
  if (isLoading) {
    return (
      <div className="max-w-8xl mt-10 shadow-2xl rounded-b-2xl border-b-gray-400 flex justify-center items-center h-64">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  // Handle error state
  if (isError) {
    return (
      <div className="max-w-8xl mt-10 shadow-2xl rounded-b-2xl border-b-gray-400 flex flex-col justify-center items-center h-64">
        <div className="text-lg text-red-600 mb-4">
          Error loading data:{" "}
          {error instanceof Error ? error.message : "Unknown error"}
        </div>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  const sites = queryResult?.data || [];
  const totalItems = queryResult?.total || 0;

  return (
    <div className="max-w-8xl mt-10 shadow-2xl rounded-b-2xl border-b-gray-400 relative">
      {/* Optional: Show loading indicator when fetching */}
      {isFetching && (
        <div className="absolute top-0 right-0 mt-2 mr-2 z-10">
          <div className="text-sm text-blue-600">Updating...</div>
        </div>
      )}

      <TableWrapper<Site>
        columns={columns}
        data={sites}
        tableOptions={{
          pagination: {
            pageSizeOptions: [5, 10, 20],
            defaultPageSize: 5,
            totalItems: 100, // Pass total for server-side pagination
          },
          filters: filters,
          actions: actions,
        }}
        onTableStateChange={handleTableStateChange}
      />
    </div>
  );
}
