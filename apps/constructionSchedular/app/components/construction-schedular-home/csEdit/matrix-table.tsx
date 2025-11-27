import React from "react";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { Checkbox } from "primereact/checkbox";
import { CSDropdown } from "@libs/ui";
// import "./MatrixPrimeTable.css"; // optional styling

interface ColumnDef {
  field: string;
  header: string;
  type?:
    | "text"
    | "dropdown"
    | "checkbox"
    | "date"
    | "blank"
    | "csDropdown"
    | ((row: any, col: string) => string);
  options?: { label: string; value: any }[];
  className?: string;
}

interface MatrixPrimeTableProps {
  data: Record<string, Record<string, string | number | boolean | Date | null>>;
  colDefinitions: ColumnDef[];
  leftColumnsDefs?: any;
  /**  row/column visibility prop1 */
  rowColumnVisibility?: Record<string, string[]>;
  calendarWidth?: string; // passing calendar width
}

export const MatrixPrimeTable: React.FC<MatrixPrimeTableProps> = ({
  data,
  colDefinitions,
  leftColumnsDefs,
  rowColumnVisibility,
  calendarWidth = "w-[100%] h-6 text-xs", // default small size
}) => {
  const rowKeys = Object.keys(data); // e.g. ['storePlanner','hvacPlan','survey']

  const renderCell = (rowKey: string, colDef: ColumnDef, subKey: string) => {
    const value = data[rowKey]?.[subKey];
    const type =
      typeof colDef.type === "function"
        ? colDef.type(data[rowKey], subKey)
        : colDef.type;

    switch (type) {
      case "checkbox":
        return <Checkbox checked={!!value} onChange={() => {}} />;
      case "text":
        return (
          <InputText
            value={(value as string) || ""}
            onChange={() => {}}
            className="p-inputtext-sm w-full h-8"
          />
        );
      case "dropdown":
        return (
          <Dropdown
            value={value}
            options={colDef.options || []}
            onChange={() => {}}
            className="w-full p-inputtext-sm h-8"
            placeholder="Select"
          />
        );
      case "csDropdown":
        return (
          <CSDropdown
            label="Superintendent Overall Evaluation"
            className="h-8 w-full text-sm"
            options={colDef.options || []}
            onChange={() => {}}
            onDelete={() => {}}
            onAddNew={() => {}}
            loading={false}
            isDeleteLoading={false}
            labelKey="label"
            valueKey="value"
          />
        );
      case "date":
        return (
          <Calendar
            value={value ? new Date(value as string) : null}
            onChange={() => {}}
            showIcon
            dateFormat="mm/dd/yy"
            className={`${calendarWidth} h-8 cs-calendar`}
          />
        );
      case "blank":
        return <span></span>;
      default:
        return <span>{(value as string) || ""}</span>;
    }
  };

  return (
    <table className="p-datatable p-component border-separate border-spacing-y-3 border-spacing-x-0 gap-1.7 w-full">
      <thead>
        <tr className="text-sm">
          <th></th>
          {colDefinitions.map((col) => (
            <th
              style={{ fontWeight: "normal" }}
              className="text-[#1e293b]"
              key={col.field}
            >
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rowKeys.map((rowKey) => {
          // rendering left column definitions
          const leftLabel = leftColumnsDefs?.[rowKey] ?? rowKey;
          return (
            <tr key={rowKey} className="gap-5">
              <span className="text-sm text-[#1e293b]">{leftLabel}: </span>
              {/* {colDefinitions.map((col) => (
                  <td key={col.field} className="gap-5 px-2">
                    {renderCell(rowKey, col, col.field)}
                  </td>
                ))} */}
              {colDefinitions.map((col) => {
                //  NEW: hide columns not allowed for this row  show/hide colums
                if (
                  rowColumnVisibility &&
                  rowColumnVisibility[rowKey] &&
                  !rowColumnVisibility[rowKey].includes(col.field)
                ) {
                  // return null; // skip cell this will work for contact tab UI
                  return <td key={col.field}></td>;
                }

                return (
                  <td
                    key={col.field}
                    className={`gap-5 px-2 text-sm ${col.className}`}
                  >
                    {renderCell(rowKey, col, col.field)}
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
