import React, { useEffect, useState } from "react";
import { Checkbox } from "primereact/checkbox";

import { MatrixPrimeTable } from "../matrix-table";
import { CSDropdown } from "@libs/ui";

const columns: any = [
  { field: "", header: "", type: "blank" },
  { field: "date", header: "Date", type: "date" },
  { field: "by", header: "By", type: "text" },
];
const leftColumnsDefs: any = {
  punchListFilledOut: "Punch List Filled Out",
  punchListCompletedDone: "Punch ListCompleted 'Done'",
};
const data: any = {
  punchListFilledOut: { ordered: "", installed: "" },
  punchListCompletedDone: { ordered: "", installed: "" },
};

export function PunchListTab() {
  const [checked, setChecked] = useState(false);

  const statusOptions = [
    { label: "Excellent", value: "excellent" },
    { label: "Good", value: "good" },
    { label: "Average", value: "average" },
    { label: "Poor", value: "poor" },
  ];
  useEffect(() => {
    setTimeout(() => {
      console.log("chhh", checked);
      setChecked((prev) => !prev);
    }, 2000);
  }, []);

  return (
    <div className="grid grid-cols-12 ml-5">
      <div className="col-span-7">
        <MatrixPrimeTable
          data={data}
          colDefinitions={columns}
          leftColumnsDefs={leftColumnsDefs}
        />
        <div className="grid grid-cols-12 gap-6 items-center">
          {/* Superintendent Overall Evaluation */}
          <label className="col-span-4 text-sm text-gray-700">
            Superintendent Overall Evaluation:
          </label>
          <div className="col-span-5 -ml-5 w-[19.6rem]">
            <CSDropdown
              label="Superintendent Overall Evaluation"
              className="h-8 w-full text-sm"
              options={statusOptions}
              onChange={() => {}}
              onDelete={() => {}}
              onAddNew={() => {}}
              loading={false}
              isDeleteLoading={false}
              labelKey="label"
              valueKey="value"
            />
          </div>
          {/* Punchlist Pictures Reviewed */}
          <div className="col-span-4" />
          <div className="col-span-4 -ml-5 flex items-center gap-3">
            <Checkbox
              onChange={(e) => setChecked(e.checked ?? false)}
              checked={checked}
            />
            <label className="col-span-4 text-right text-sm text-gray-700">
              Punchlist Pictures Reviewed
            </label>
          </div>

          <div className="col-span-4" />
          <div className="col-span-4" />
          {/* Punchlist Pictures Issues */}
          <div className="col-span-4 -ml-5 flex items-center gap-3">
            <Checkbox
              onChange={(e) => setChecked(e.checked ?? false)}
              checked={checked}
            />
            <label className="col-span-4 text-right text-sm text-gray-700">
              Punchlist Pictures Issues
            </label>
          </div>

          <div className="col-span-4" />
        </div>
      </div>
    </div>
  );
}
export default PunchListTab;
