import React from "react";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { Checkbox } from "primereact/checkbox";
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
    | ((row: any, col: string) => string);
  options?: { label: string; value: any }[];
}

interface MatrixPrimeTableProps {
  data: Record<string, Record<string, string | number | boolean | Date | null>>;
  colDefinitions: ColumnDef[];
  leftColumnsDefs?: any;
  /**  row/column visibility prop1 */
  rowColumnVisibility?: Record<string, string[]>;
  calendarWidth?: string; // passing calendar width
  dropdownWidth?: string // pass dropdownss width
  matrixTableSpace?: string // to add the space in between table prop
  inputFieldWidth?: string // to adjust the input field width 
  leftColumnsMarginRight?: any // to adjust the alignments of leftcolumnDefs and headercolumns
}

export const MatrixPrimeTable: React.FC<MatrixPrimeTableProps> = ({
  data,
  colDefinitions,
  leftColumnsDefs,
  rowColumnVisibility,
  calendarWidth = "w-[100%] h-6 text-xs", // default small size
  dropdownWidth = "w-full",
  matrixTableSpace = "",
  inputFieldWidth="w-full h-8",
  leftColumnsMarginRight={}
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
        // return <Checkbox checked={!!value} onChange={() => {}} />;
        return (
          <Checkbox
            checked={!!value}
            onChange={() => {}}
            className={
              subKey === "actual" ? "mr-7 items-center" :
              subKey === "issues" ? "mr-7 items-center" :
              ""
            }
          />
        );
        
      case "text":
        return (
          <InputText
            value={(value as string) || ""}
            onChange={() => {}}
            className={`${inputFieldWidth} p-inputtext-sm h-8`}

          />
        );
      case "dropdown":
        return (
          <Dropdown
            value={value}
            options={colDef.options || []}
            onChange={() => {}}
            className={`${dropdownWidth} p-inputtext-sm h-8`}
            placeholder=""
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
    <table className={`p-datatable p-component border-separate border-spacing-y-3 border-spacing-x-0 gap-1 ${matrixTableSpace}`}>
        <thead>
          <tr className="text-sm">
            <th></th>
            {colDefinitions.map((col) => (
              <th style={{ fontWeight: "normal", }} className="text-[#1e293b]"  key={col.field}>{col.header}</th>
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
                    <td key={col.field} className="gap-5 px-2 text-sm">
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
