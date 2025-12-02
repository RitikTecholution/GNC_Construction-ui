import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Checkbox } from "primereact/checkbox";
import { Calendar } from "primereact/calendar";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import { MatrixPrimeTable } from "../matrix-table";

const columns: any = [
  { field: "required", header: "Required", type: "checkbox" },
  { field: "sent", header: "Sent", type: "date" },
  { field: "received", header: "Received", type: "date" },
  { field: "completed", header: "Completed", type: "checkbox", className: "mr-4" },
  { field: "issues", header: "issues", type: "checkbox" },
];

const leftColumnsDefs: any = {
  fontSign: "Front Sign",
  rearSign: "Rear Sign",
  sideSign: "Side Sign",
  bladeSign: "Blade Sign",
  pylonSign: "Pylon Sign",
  awning: "Awning",
};

const data: any = {
  fontSign: { ordered: "10/12/2025", installed: "10/18/2025" },
  rearSign: { ordered: "10/12/2025", installed: "10/18/2025" },
  sideSign: { ordered: "10/12/2025", installed: "10/18/2025" },
  bladeSign: { ordered: "10/12/2025", installed: "10/18/2025" },
  pylonSign: { ordered: "10/12/2025", installed: "10/18/2025" },
  awning: { ordered: "10/12/2025", installed: "10/18/2025" },
};

// 2nd section definitions
const secondSectionHeaderColumns: any = [
  { field: "ordered", header: "Ordered", type: "date" },
  { field: "installed", header: "Installed", type: "date" },
  { field: "status", header: "Status", type: "dropdown" },
  { field: "approved", header: "Approved", type: "date" },
];

const secondSectionLeftColumnsDefs: any = {
  signDrawings: "Sign Drawings",
  signQuote: "Sign Quote",
};

const secondSectionData: any = {
  signDrawings: { ordered: "10/12/2025", installed: "10/18/2025" },
  signQuote: { ordered: "10/12/2025", installed: "10/18/2025" },
};

const secondSectionRowColumnVisibility = {
  signDrawings: ["ordered", "installed", "status", "approved"],
  signQuote: ["ordered", "installed"],
};

export function SignTab() {
  const [salesSF, setSalesSF] = useState<Date | null>(null);

  return (
    <div>
      <div className="grid grid-cols-12">
        <div className="col-span-6">
          <MatrixPrimeTable
            data={data}
            colDefinitions={columns}
            leftColumnsDefs={leftColumnsDefs}
            calendarWidth="w-43"
          />
          <div className="col-span-12 flex mt-3 items-center">
            <label
              htmlFor="status"
              className="text-sm text-gray-700 text-right mr-3"
            >
              Distribution:
            </label>
            <Dropdown
              id="status"
              className="h-8 text-xs w-130"
              value={status}
              options={ []}
              // onChange={(e) => handleChange(fieldName, e.value)}
            />
          </div>
        </div>

        <div className="col-span-6 flex mt-[0.6rem]">
          {/* Vertical divider on the left */}
          <div className="border-l-2 border-dotted border-gray-300 mr-4 -ml-15"></div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex flex-row items-center gap-2 w-65">
              <span className="text-sm whitespace-nowrap text-[#1e293b]">
                MP Completed:
              </span>
              <Calendar
                value={salesSF}
                onChange={(e) => setSalesSF(e.value ?? null)}
                dateFormat="mm/dd/yy"
                showIcon
                placeholder=""
                className="w-100 h-8 cs-calendar"
              />
            </div>

            <div className="mt-10">
              <MatrixPrimeTable
                data={secondSectionData}
                colDefinitions={secondSectionHeaderColumns}
                leftColumnsDefs={secondSectionLeftColumnsDefs}
                rowColumnVisibility={secondSectionRowColumnVisibility}
                calendarWidth="w-39"
                dropdownWidth="w-39"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default SignTab;
