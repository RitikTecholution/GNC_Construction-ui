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

interface TableState {
  search: string;
  filters: Record<string, string | null>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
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
  data: any[]; // Only current page
  tableOptions?: TableOptions<TData>;
  totalItems: number;
  loading:boolean;
  onTableStateChange?: (state: {
    search: string;
    filters: Record<string, string | null>;
    pagination: { pageIndex: number; pageSize: number };
  }) => void;
};

export function TableWrapper<TData extends Record<string, any>>({
  columns,
  data,
  tableOptions,
  onTableStateChange,
  totalItems,
  loading
}: TableWrapperProps<TData>) {
  const navigate = useNavigate();

  const defaultPageSize = tableOptions?.pagination?.defaultPageSize || 5;

  const [tableState, setTableState] = useState<TableState>({
    search: "",
    filters: {},
    pagination: {
      pageIndex: 0,
      pageSize: defaultPageSize,
    },
  });

  // Trigger parent when table state changes
  useEffect(() => {
    const { search, filters, pagination } = tableState;
    console.log("here", search, pagination.pageSize, pagination.pageIndex);

    onTableStateChange?.({
      search,
      filters,
      pagination,
    });
  }, [tableState]);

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

  // Update filters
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
          // const newPageIndex = Math.floor(e.first / e.rows);
          console.log("here 2");
          const newPageIndex = e.page || 0;
          setPageIndex(newPageIndex);
          setPageIndex(newPageIndex);
          setPageSize(e.rows);
        }}
        tableStyle={{ minWidth: "50rem" }}
        className="border border-gray-200 rounded"
        header={
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <span className="p-input-icon-left">
                {/* <InputText
                  placeholder="Search by name, city, state"
                  value={tableState.search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-64"
                /> */}
                <IconField iconPosition="left">
                  <InputIcon className="pi pi-search"> </InputIcon>
                  <InputText
                    type="search"
                    placeholder="Search by name, city, state"
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-96"
                  />
                </IconField>
              </span>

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

            <CommonButton
              icon="pi pi-plus"
              value="Create New Estimation"
              className="space-x-1 bg-dark-red text-white px-4 py-2 rounded transition cursor-pointer text-md font-light"
              onClick={() => navigate("/create")}
            />
          </div>
        }
      >
        <Column field="siteNumber" header="Project ID" />
        <Column field="siteName" header="Site Name" />
        <Column field="city" header="City" />
        <Column field="state" header="State" />
        <Column field="projectManager" header="Project Manager" />
        <Column field="totalCost" header="Total Cost" />

        {tableOptions?.actions?.length && (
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
        )}
      </DataTable>
    </div>
  );
}
