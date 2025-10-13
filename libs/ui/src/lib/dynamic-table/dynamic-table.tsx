import { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import CommonButton from "../common-ui/CommonButon";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { formatToTwoDecimal } from "../format-decimals";

interface TableState {
  search: string;
  filters: Record<string, string | null>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  searchField: string;
}

type FilterOption = {
  field: string;
  label: string;
  options: string[];
};

type ActionOption<TData> = {
  label: string;
  icon?: string;
  className?: string;
  onClick: (row: TData) => void;
};

type TableOptions<TData> = {
  pagination?: {
    pageSizeOptions?: number[];
    defaultPageSize?: number;
  };
  filters?: FilterOption[];
  actions?: ActionOption<TData>[];
};

type TableWrapperProps<TData extends Record<string, any>> = {
  columns: ColumnDef<TData, any>[];
  data: any[];
  tableOptions?: TableOptions<TData>;
  totalItems: number;
  loading: boolean;
  enableCreate:boolean;
  onTableStateChange?: (state: {
    search: string;
    filters: Record<string, string | null>;
    pagination: { pageIndex: number; pageSize: number };
    searchField: string;
  }) => void;
};

export function TableWrapper<TData extends Record<string, any>>({
  columns,
  data,
  tableOptions,
  onTableStateChange,
  totalItems,
  loading,
  enableCreate
}: TableWrapperProps<TData>) {
  console.log("enableCreate", enableCreate)
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  // Define searchable fields for dropdown
  const searchFields = ["Site Name", "City", "State"];

  const defaultPageSize = tableOptions?.pagination?.defaultPageSize || 5;

  const [tableState, setTableState] = useState<TableState>({
    search: params.get("search") || "",
    filters: {},
    pagination: {
      pageIndex: params.get("page") ? parseInt(params.get("page") || "0", 10) : 0,
      pageSize: defaultPageSize,
    },
    searchField: params.get("searchField") ||  "Site Name",
  });

  // Notify parent on table state change
  useEffect(() => {
    const { search, filters, pagination, searchField } = tableState;
    onTableStateChange?.({
      search,
      filters,
      pagination,
      searchField,
    });
  }, [tableState, onTableStateChange]);

  // Update search
  const setSearch = (value: string) => {
    setTableState((prev) => ({
      ...prev,
      search: value,
      pagination: {
        ...prev.pagination,
        pageIndex: 0,
      },
    }));
  };

  // Update search field (dropdown)
  const setSearchField = (field: string) => {
    setTableState((prev) => ({
      ...prev,
      searchField: field,
      pagination: {
        ...prev.pagination,
        pageIndex: 0,
      },
    }));
  };

  // Update filters (other dropdown filters)
  const updateFilters = (field: string, value: string | null) => {
    setTableState((prev) => ({
      ...prev,
      filters: {
        ...prev.filters,
        [field]: value,
      },
    }));
  };

  // Update page size
  const setPageSize = (size: number) => {
    setTableState((prev) => ({
      ...prev,
      pagination: {
        ...prev.pagination,
        pageSize: size,
      },
    }));
  };

  // Update page index
  const setPageIndex = (index: number) => {
    setTableState((prev) => ({
      ...prev,
      pagination: {
        ...prev.pagination,
        pageIndex: index,
      },
    }));
  };

  const handleSearchChnage = (e: any) => {
    setSearch(e.target.value);
    params.set("search", e.target.value);
    params.set("searchField", tableState.searchField);
    params.set("page", "0");
    const newUrl = window.location.pathname + "?" + params.toString();
    window.history.replaceState({}, "", newUrl);
  };

  return (
    <div className="p-6 bg-white rounded-lg space-y-4 relative">
      <DataTable
        value={data}
        loading={loading}
        lazy
        paginator
        totalRecords={totalItems}
        first={tableState.pagination.pageIndex * tableState.pagination.pageSize}
        rows={tableState.pagination.pageSize}
        rowsPerPageOptions={
          tableOptions?.pagination?.pageSizeOptions || [5, 10, 20]
        }
        onPage={(e) => {
          const newPageIndex = e.page ?? 0;
          setPageIndex(newPageIndex);
          setPageSize(e.rows);
          params.set("page", newPageIndex.toString());
          const newUrl = window.location.pathname + "?" + params.toString();
          window.history.replaceState({}, "", newUrl);
        }}
        tableStyle={{ minWidth: "50rem" }}
        className="border border-gray-200 rounded"
        header={
          <div className="flex items-center justify-between gap-4">
            <div className="flex gap-3 items-center">
              {/* Search input */}
              <span className="p-input-icon-left">
                <IconField iconPosition="left">
                  <InputIcon className="pi pi-search" />
                  <InputText
                    type="search"
                    placeholder={
                      tableState.searchField
                        ? `Search by ${tableState.searchField}`
                        : "Search by city, state, site name"
                    }
                    value={tableState.search}
                    onChange={(e) => handleSearchChnage(e)}
                    className="w-96 ml-2 p-2 pl-8"
                    disabled={!tableState.searchField}
                  />
                </IconField>
              </span>

              {/* Dropdown for selecting search field */}
              <Dropdown
                value={tableState.searchField || null}
                options={searchFields.map((field) => ({
                  label: field,
                  value: field,
                }))}
                onChange={(e) => {
                  setSearchField(e.value);
                  params.set("searchField", e.value);
                  const newUrl =
                    window.location.pathname + "?" + params.toString();
                  window.history.replaceState({}, "", newUrl);
                }}
                placeholder="Search filter"
                className="w-50"
                emptyMessage="Select field"
              />

              {/* Additional filters dropdowns */}
              {tableOptions?.filters?.map((filter) => (
                <Dropdown
                  key={filter.field}
                  value={tableState.filters[filter.field] ?? null}
                  options={filter.options.map((opt) => ({
                    label: opt,
                    value: opt,
                  }))}
                  onChange={(e) => updateFilters(filter.field, e.value)}
                  placeholder={filter.label}
                  className="w-40"
                  showClear
                />
              ))}
            </div>

            {/* Create new estimation button */}
            {enableCreate && <CommonButton
              icon="pi pi-plus"
              value="Create New Estimation"
              className="flex justify-center items-center gap-2.5 bg-red-500 text-white px-4 py-2 rounded transition cursor-pointer text-md font-light"
              onClick={() => navigate("/create")}
            />}
          </div>
        }
      >
        {/* Columns */}
        <Column field="estimationNumber" header="Project ID" />
        <Column field="siteName" header="Site Name" />
        <Column field="city" header="City" />
        <Column field="state" header="State" />
        <Column field="projectManager" header="Project Manager" />
        <Column
          field="totalCost"
          header="Total Cost"
          body={(rowData) => formatToTwoDecimal(rowData.totalCost)}
        />

        {/* Actions */}
        {tableOptions?.actions?.length ? (
          <Column
            header=""
            body={(rowData: TData) => (
              <div className="flex gap-2">
                {tableOptions.actions?.map((action, idx) => (
                  <CommonButton
                    key={idx}
                    icon={action.icon}
                    value={action.label}
                    className={action.className}
                    onClick={() => action.onClick(rowData)}
                  />
                ))}
              </div>
            )}
          />
        ) : null}
      </DataTable>
    </div>
  );
}
