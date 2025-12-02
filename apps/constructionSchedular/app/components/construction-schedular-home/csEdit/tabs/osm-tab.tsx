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
 { field: "", header: "", type: "blank" }, // commenting as UX has removed this check box
  { field: "vendor", header: "Vendor", type: "dropdown" },
  { field: "typeOfUse", header: "Type of Use", type: "dropdown" },
];

const leftColumnsDefs: any = {
  bulk: "Bulk",
  fixtures: "Fixtures",
  flooring: "Flooring",
  grille: "Grille",
  hvac: "HVAC",
  lighting: "Lighting",
  lock: "Lock",
  plexi: "Plex",
};

const data: any = {
  bulk: { ordered: "10/12/2025", installed: "10/18/2025" },
  fixtures: { ordered: "10/12/2025", installed: "10/18/2025" },
  flooring: { ordered: "10/12/2025", installed: "10/18/2025" },
  grille: { ordered: "10/12/2025", installed: "10/18/2025" },
  hvac: { ordered: "10/12/2025", installed: "10/18/2025" },
  lighting: { ordered: "10/12/2025", installed: "10/18/2025" },
  lock: { ordered: "10/12/2025", installed: "10/18/2025" },
  plexi: { ordered: "10/12/2025", installed: "10/18/2025" },
};

const rowColumnVisibility ={
  bulk:["vendor"],
  fixtures:["vendor", "typeOfUse"],
  flooring:["vendor", "typeOfUse"],
  grille:["", "vendor"],
  hvac:["", "vendor"],
  lighting:[ "vendor", "typeOfUse"],
  lock:[ "vendor"],
  plexi:["vendor"],
}

export function OsmTab() {
  const value = [] as any;
  const options = [] as any;
  const [checked, setChecked] = useState(false);

  return (
    <div className="grid grid-cols-12 ml-5">
      <div className="col-span-6">
        <MatrixPrimeTable
          data={data}
          colDefinitions={columns}
          leftColumnsDefs={leftColumnsDefs}
          rowColumnVisibility={rowColumnVisibility}
          dropdownWidth="w-[18vw]"
        />
      </div>
      <div className="col-span-9 flex flex-row mt-4 space-x-4">
        <div className="flex flex-row mt-4">
          <div className="flex align-center items-center mt-4">
            <label
              htmlFor="status"
              className="text-sm text-gray-700 text-right mr-4"
            >
              Sign:
            </label>
            <Dropdown
              value={value}
              options={(options as any) || []}
              onChange={() => {}}
              className="ml-[1.8rem] w-68 p-inputtext-sm h-8"
              placeholder=""
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="status"
              className="text-sm text-gray-700 text-center mr-4"
            >
              First Sign
            </label>
            <Dropdown
              value={value}
              options={(options as any) || []}
              onChange={() => {}}
              className="w-68 p-inputtext-sm h-8 ml-4"
              placeholder=""
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="status"
              className="text-sm text-gray-700 text-center mr-4"
            >
              Second Sign
            </label>
            <Dropdown
              value={value}
              options={(options as any) || []}
              onChange={() => {}}
              className="w-68 p-inputtext-sm h-8 ml-4"
              placeholder=""
            />
          </div>
        </div>
      </div>
      <div className="col-span-12 flex items-start mt-4">
        <label
          htmlFor="status"
          className="text-sm text-gray-700 text-right"
        >
          Takeoff Completed:
        </label>
        <Checkbox className="ml-5"
          onChange={(e) => setChecked(e.checked ?? false)}
          checked={checked}
        ></Checkbox>
      </div>
    </div>
  );
}

export default OsmTab;
