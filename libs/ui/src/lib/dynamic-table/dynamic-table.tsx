import React, { useEffect, useMemo, useState } from "react";
import {
  ColumnDef,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel,
  getPaginationRowModel,
} from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";
import CommonButton from "../common-ui/CommonButon";

import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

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
    totalItems: 100
  };
  filters?: FilterOption[];
  actions?: ActionOption<TData>[];
};

type TableWrapperProps<TData extends Record<string, any>> = {
  columns: ColumnDef<TData, any>[];
  data: TData[];
  tableOptions?: TableOptions<TData>;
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
}: TableWrapperProps<TData>) {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string | null>>({});
  const [pageSize, setPageSize] = useState(
    tableOptions?.pagination?.defaultPageSize || 5
  );
  const [pageIndex, setPageIndex] = useState(0);

  const updateFilters = (field: string, value: string | null) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  // Emit external state when search, filters, or pagination changes
  useEffect(() => {
    onTableStateChange?.({
      search,
      filters,
      pagination: { pageIndex, pageSize },
    });
  }, [search, filters, pageSize, pageIndex]);

  


  return (
    <div className="p-6 bg-white rounded-lg  space-y-4">
      <DataTable
        className="border-solid border-[1px] border-gray-200 rounded-x"
        value={data}
        paginator
        rows={pageSize}
        onPage={(e) => {
          setPageIndex(Math.floor(e.first / e.rows));
          setPageSize(e.rows);
        }}
        totalRecords={data.length}
        rowsPerPageOptions={tableOptions?.pagination?.pageSizeOptions || [5, 10, 20]}
        tableStyle={{ minWidth: "50rem" }}
        header={
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 ">
            <div className="flex flex-col sm:flex-row gap-3 ">
              <span className="p-input-icon-left">
                <InputText
                  placeholder="Search by name, city, state"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-64"
                />
              </span>

              {tableOptions?.filters?.map((filter) => (
                <Dropdown
                  key={filter.field}
                  value={filters[filter.field] ?? null}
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
              className=" space-x-1 bg-dark-red text-white px-4 py-2 rounded transition cursor-pointer text-md font-light"
              onClick={() => navigate("/create")}
            />
          </div>
        }
      >
        <Column field="site" header="Project ID" />
        <Column field="siteName" header="Site Name" />
        <Column field="city" header="City" />
        <Column field="state" header="State" />
        <Column field="projectManager" header="Project Manager" />
        <Column field="totalCost" header="Total Cost" />

        {tableOptions?.actions && (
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
