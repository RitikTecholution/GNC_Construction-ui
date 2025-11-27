import React, { useState } from "react";
import { MatrixPrimeTable } from "../matrix-table";
import { Calendar } from "primereact/calendar";

const columns: any = [
  { field: "", header: "", type: "blank" },
  {
    field: "notApplicable",
    header: "Not Applicable",
    type: "checkbox",
    className: "text-center",
  },
  { field: "company", header: "Company", type: "text" },
  { field: "telephone", header: "Telephone", type: "text" },
  { field: "setupRequested", header: "Setup Requested", type: "text" },
  { field: "setupScheduled", header: "Setup Scheduled", type: "text" },
  { field: "turnedOn", header: "Turned On", type: "text" },
];

const leftColumnsDefs: any = {
  electric: "Electric",
  gas: "Gas",
  telephone: "Telephone",
  water: "Water",
};

const data: any = {
  electric: { ordered: "10/12/2025", installed: "10/18/2025" },
  gas: { ordered: "10/12/2025", installed: "10/18/2025" },
  telephone: { ordered: "10/12/2025", installed: "10/18/2025" },
  water: { ordered: "10/12/2025", installed: "10/18/2025" },
};

export function UtilitiesTab() {
  const [formData, setFormData] = useState({ comments: "" });
  const [salesSF, setSalesSF] = useState<Date | null>(null);

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="space-y-4">
      {/* Top date row */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-normal text-[#1E293B]">
          Utilities Sheet Ready:
        </span>

        <Calendar
          value={salesSF}
          onChange={(e) => setSalesSF(e.value ?? null)}
          dateFormat="mm/dd/yy"
          showIcon
          className="h-8 cs-calendar"
        />
      </div>

      {/* Table */}
      <div className="grid grid-cols-12 ml-5">
        <div className="col-span-10">
          <MatrixPrimeTable
            data={data}
            colDefinitions={columns}
            leftColumnsDefs={leftColumnsDefs}
          />
        </div>
      </div>

      {/* Comments */}
    </div>
  );
}

export default UtilitiesTab;
