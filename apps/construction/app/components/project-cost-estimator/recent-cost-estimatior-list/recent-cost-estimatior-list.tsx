import React, { useState, useCallback } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { TableWrapper } from "@libs/ui";
import { ColumnDef } from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";
import { estimationService } from "../../../service.instances";
import { ApiResponse, PaginationList } from "libs/http/http";
import { EstimationListItem } from "@libs/services";
import {useDebounce} from '@libs/utils'
import { useAuthStore } from "@libs/store";

type TableState = {
  search: string;
  searchField: string;
  pagination: { pageIndex: number; pageSize: number };
};

const columns: ColumnDef<EstimationListItem>[] = [
  { accessorKey: "estimationNumber", header: "Site" },
  { accessorKey: "siteName", header: "Site Name" },
  { accessorKey: "city", header: "City" },
  { accessorKey: "state", header: "State" },
  { accessorKey: "projectManager", header: "Project Manager" },
  { accessorKey: "totalCost", header: "Total Cost" },
];

export default function EstimationsPage() {
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const search = params.get("search") || "";
  const searchField = params.get("searchField") || "";
  const page = parseInt(params.get("page") || "0", 10);
  const baseURL = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";

  const permission = useAuthStore((state) => state.rolePermissions);
  
  
  const actions = [
    {
      label: "View",
      className:
        "text-black px-2 py-2 border-[0.5px] border-gray-800 rounded-lg shadow-sm cursor-pointer hover:text-white hover:bg-blue-600",
      onClick: (row: EstimationListItem) => {
        navigate(`/edit/${row.estimationNumber}?search=${search}&searchField=${searchField}&page=${page}`);
      },
    },
  ];

  const [tableState, setTableState] = useState<TableState>({
    search: "",
    searchField: "", // Initially empty
    pagination: { pageIndex: 0, pageSize: 5 },
  });

  // 👇 Apply debounce to search term
  const debouncedSearch = useDebounce(tableState.search, 500);

  // Fetch data with react-query
  const { data, isLoading, isError, error, isFetching, refetch } = useQuery<
    ApiResponse<PaginationList<EstimationListItem>>
  >({
    queryKey: [
      "sites",
      debouncedSearch,
      tableState.pagination.pageIndex,
      tableState.pagination.pageSize,
      tableState.searchField,
    ],
    queryFn: () => {
      const params = {
        PageNumber: tableState.pagination.pageIndex + 1,
        PageSize: tableState.pagination.pageSize,
        searchParams: tableState.search,
        searchType: tableState.searchField,
      };
      return estimationService.findAllEstimations(params);
    },
    placeholderData: keepPreviousData,
    staleTime: 1000,
    gcTime: 1000,
    retry: 2,
    refetchOnWindowFocus: false,
    structuralSharing: false
  });
  const handleTableStateChange = useCallback((state: TableState) => {
    setTableState(state);
  }, []);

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

  return (
    <div className="max-w-8xl mt-10 shadow-2xl rounded-b-2xl border-b-gray-400 relative">

      <TableWrapper<EstimationListItem>
        columns={columns}
        loading={isLoading || isFetching}
        data={data?.data?.items || []}
        tableOptions={{
          pagination: {
            pageSizeOptions: [5, 10, 20],
            defaultPageSize: 10,
          },
          actions: actions,
        }}
        totalItems={data?.data.meta.totalCount || 0}
        onTableStateChange={handleTableStateChange}
        enableCreate={permission.create}
      />
    </div>
  );
}
