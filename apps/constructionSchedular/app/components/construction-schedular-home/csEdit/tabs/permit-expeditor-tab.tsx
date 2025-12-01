import React, { useEffect, useState } from "react";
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
  { field: "contact", header: "Contact", type: "text" },
  { field: "telephone", header: "Telephone", type: "text" },
  { field: "email", header: "E-mail", type: "text" },
  { field: "checkNumber", header: "Check Number", type: "text" },
  { field: "checkAmount", header: "Check Amount", type: "text" },
  { field: "reviewNumber", header: "Review Number", type: "text" },
  { field: "sent", header: "Sent", type: "date" },
  { field: "revisions", header: "Revisions", type: "date" },
  { field: "completed", header: "Completed", type: "date" },
];

const leftColumnsDefs: any = {
  city: "City",
  electrical: "Electrical",
  fire: "Fire",
  health: "Health",
  ras: "RAS",
  state: "State",
  zoning: "Zoning",
};

const data: any = {
  city: { ordered: "10/12/2025", installed: "10/18/2025" },
  electrical: { ordered: "10/12/2025", installed: "10/18/2025" },
  fire: { ordered: "10/12/2025", installed: "10/18/2025" },
  health: { ordered: "10/12/2025", installed: "10/18/2025" },
  ras: { ordered: "10/12/2025", installed: "10/18/2025" },
  state: { ordered: "10/12/2025", installed: "10/18/2025" },
  zoning: { ordered: "10/12/2025", installed: "10/18/2025" },
};

// bottom section
const bottomSection: any = [
  { field: "projected", header: "Projected", type: "date" },
  { field: "actual", header: "Actual", type: "date" },
];
const bottomSectionLeftColumnsDefs: any = {
  purchaseOrder: "Purchase Order",
  permitsCompleted: "Permits Completed",
};

const bottomSectiondata : any ={
  purchaseOrder: { ordered: "10/12/2025", installed: "10/18/2025" },
  permitsCompleted: { ordered: "10/12/2025", installed: "10/18/2025" },
}

export function PermitExpeditorTab() {
  const value = "";
  const [checked, setChecked] = useState(false);
  const [salesSF, setSalesSF] = useState<Date | null>(null);
  // useEffect(()=>{
  //   setTimeout(()=>{
  //     window.location.reload()
  //     console.log("here2")
  //   }, 20000)
  // })

  return (
    <div>
      <div className="grid grid-cols-12">
        <div className="col-span-12">
          <MatrixPrimeTable
            data={data}
            colDefinitions={columns}
            leftColumnsDefs={leftColumnsDefs}
          />
        </div>
      </div>
      <div className="flex">
        <div className="col-span-3 mr-3">
          <label
            htmlFor="status"
            className="text-sm text-gray-700 text-right mr-4"
          >
            Days:
          </label>
          <InputText
            value={(value as string) || ""}
            onChange={() => {}}
            className="p-inputtext-sm w-20 h-8"
          />
        </div>
        <div className="col-span-3">
          <label
            htmlFor="status"
            className="text-sm text-gray-700 text-right mr-5"
          >
            Purchase order:
          </label>
          {/* <InputText
            value={(value as string) || ""}
            onChange={() => {}}
            className="p-inputtext-sm w-30 h-8"
          /> */}
          <Calendar
            value={salesSF}
            onChange={(e) => setSalesSF(e.value ?? null)}
            dateFormat="mm/dd/yy"
            showIcon
            placeholder=""
            className="w-40 h-8 cs-calendar"
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="ml-5 justify-center">
            <Checkbox
              onChange={(e) => setChecked(e.checked ?? false)}
              checked={checked}
            ></Checkbox>
            <label
              htmlFor="status"
              className="text-sm text-gray-700 text-right ml-5"
            >
              Landlord Approval Required Before Sending Permit:
            </label>
          </div>
          <div className="ml-5">
            <Checkbox
              onChange={(e) => setChecked(e.checked ?? false)}
              checked={checked}
            ></Checkbox>
            <label
              htmlFor="status"
              className="text-sm text-gray-700 text-right ml-5"
            >
              Contractor Required Before Sending Permit:
            </label>
          </div>
          <div className="ml-5">
            <Checkbox
              onChange={(e) => setChecked(e.checked ?? false)}
              checked={checked}
            ></Checkbox>
            <label
              htmlFor="status"
              className="text-sm text-gray-700 text-right ml-5"
            >
              Contractor Walkthru with Building Department Required:
            </label>
          </div>
        </div>
        <div className="col-span-10"></div>
        <div className="gap-5 w-100 space-x-5 ml-14 no-wrap-permit-table">
          <MatrixPrimeTable
            data={bottomSectiondata}
            colDefinitions={bottomSection}
            leftColumnsDefs={bottomSectionLeftColumnsDefs}
            calendarWidth="w-41"
          />
        </div>
      </div>
    </div>
  );
}

export default PermitExpeditorTab;
