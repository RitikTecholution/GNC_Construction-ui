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

const storePlannerDefinition = [
  {
    label: "Architect",
    type: "dropdown",
    name: "architect",
    options: [
      { label: "Signed", value: "signed" },
      { label: "Pending", value: "pending" },
    ],
  },
  {
    label: "Drawer",
    type: "dropdown",
    name: "drawer",
    options: [
      { label: "Signed", value: "signed" },
      { label: "Pending", value: "pending" },
    ],
  },
  {
    label: "Engineer",
    type: "dropdown",
    name: "engineer",
    options: [
      { label: "Signed", value: "signed" },
      { label: "Pending", value: "pending" },
    ],
  },
  {
    label: "Surveyor",
    type: "dropdown",
    name: "surveyor",
    options: [
      { label: "Signed", value: "signed" },
      { label: "Pending", value: "pending" },
    ],
  },
];

// 1st definition
const columns: any = [
  { field: "ordered", header: "Ordered", type: "date" },
  { field: "received", header: "Received", type: "date" },
];

const leftColumnsDefs: any = {
  blockOuts: "Blockouts",
  hvacPlan: "Hvac Plan",
  survey: "Survey",
};

const data = {
  blockOuts: { ordered: "10/12/2025", received: "10/18/2025" },
  hvacPlan: { ordered: "10/20/2025", received: "10/24/2025" },
  survey: { ordered: "7/10/2025", received: "10/14/2025" },
};

// 2nd definition
const storePlannerSecondSectionColumns: any = [
  { field: "required", header: "Required", type: "checkbox" },
  { field: "sent", header: "Sent", type: "date" },
  { field: "approvedOrrecieved", header: "Approved or Recieved", type: "date" },
];

const storePlannerThirdSectionColumns: any = [
  { field: "letter", header: "Letter", type: "checkbox" },
  { field: "sent", header: "Sent", type: "date" },
  { field: "recieved", header: "Recieved", type: "date" },
];

const storePlannerLandlordLeftColumnDefinitionData = {
  landLordDrawings: { ordered: "10/12/2025", received: "10/18/2025" },
  drawingsIfc: { ordered: "10/20/2025", received: "10/24/2025" },
  metalStorefront: { ordered: "7/10/2025", received: "10/14/2025" },
};

const storePlannerLandlordLeftColumnDefinition: any = {
  landLordDrawings: "Landlord Drawings",
  drawingsIfc: "Drawings IFC",
  metalStorefront: "Metal storefront",
};

const storePlannerThirdSectionRowColumnVisibility = {
  landLordDrawings: ["letter", "sent", "recieved"],

  drawingsIfc: ["sent"],

  metalStorefront: ["letter"],
};

// 3rd definition

const storePlannerSecondSectionLeftColumnDefinition: any = {
  mpToField: "MP to Field",
  mep: "MEP",
  checkSet: "Checkset",
};

const storePlannerLastSectionColumns: any = [
  { field: "non-sports", header: "Non-Sports", type: "text" },
  { field: "sports", header: "Sports", type: "text" },
];

const storePlannerSecondSectionLeftColumnDefinitionData = {
  mpToField: { required: true, sent: "", approvedOrrecieved: "" },

  mep: {
    required: "", // <-- prevents fallback to "ordered"
    sent: "10/20/2025",
    approvedOrrecieved: "10/24/2025",
  },

  checkSet: {
    required: "", // <-- prevents fallback to "ordered"
    sent: "7/10/2025",
    approvedOrrecieved: "", // you want this blank
  },
};

const storePlannerSecondSectionRowColumnVisibility = {
  mpToField: ["required", "sent", "approvedOrrecieved"],
  // Hide Required checkbox
  mep: ["sent", "approvedOrrecieved"],
  // Hide Required checkbox + hide Approved/Received
  checkSet: ["sent"],
};

// last section definition
const storePlannerLastSectionLeftColumnDefinitions: any = {
  gondola: "Gondola",
  leftWall: "Left Wall",
  backWall: "Back Wall",
  rightWall: "Right wall",
};

export function StorePlanner() {
  // Form state
  const [formValues, setFormValues] = useState<Record<string, any>>({});
  const [salesSF, setSalesSF] = useState<Date | null>(null);
  const [footage, setFootage] = useState<Date | null>(null);
  const [status, setStatus] = useState(null);
  const [approvedDate, setApprovedDate] = useState(null);
  const [cashWrapLocation, setCashWrapLocation] = useState(null);
  const [cashWrapSize, setCashWrapSize] = useState(null);

  const handleChange = (name: any, value: any) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-[#CEF5DB] pt-2">
      <div className="grid grid-cols-7 ">
        <div className="col-span-5 flex">
          {/* LEFT SECTION */}
          <div className="col-span-2 grid grid-cols-12">
            {storePlannerDefinition.map((field) => {
              const fieldName = field.name;

              return (
                <div
                  key={fieldName}
                  className="flex items-center col-span-12 pt-2"
                >
                  <label
                    htmlFor={fieldName}
                    className="text-sm text-[#1e293b] mr-2 w-24"
                  >
                    {field.label}:
                  </label>

                  {field.type === "dropdown" && (
                    <Dropdown
                      id={fieldName}
                      className="h-8 text-xs w-full"
                      value={formValues[fieldName] ?? ""}
                      options={field.options || []}
                      onChange={(e) => handleChange(fieldName, e.value)}
                    />
                  )}
                </div>
              );
            })}

            <div className="pt-2 col-span-12 ml-2">
              <MatrixPrimeTable
                data={data}
                colDefinitions={columns}
                leftColumnsDefs={leftColumnsDefs}
              />

              <div className="flex flex-col mt-4 gap-3">
                <div className="flex flex-row items-center gap-3 w-60">
                  <span className="text-sm whitespace-nowrap text-[#1e293b]">
                    Sales SF:
                  </span>
                  <Calendar
                    value={salesSF}
                    onChange={(e) => setSalesSF(e.value ?? null)}
                    dateFormat="mm/dd/yy"
                    showIcon
                    placeholder="Select Sales SF Date"
                    className="w-41 h-8 cs-calendar"
                  />
                </div>

                <div className="flex flex-row items-center gap-3 w-60">
                  <span className="text-sm whitespace-nowrap text-[#1e293b]">
                    Footage:
                  </span>
                  <Calendar
                    value={footage}
                    onChange={(e) => setFootage(e.value ?? null)}
                    dateFormat="mm/dd/yy"
                    showIcon
                    placeholder="Select Footage Date"
                    className="w-42 h-8 cs-calendar"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* VERTICAL DIVIDER */}
          <div className="border-l-2 border-dotted border-gray-300 mx-4 self-stretch"></div>

          {/* RIGHT SECTION */}
          <div className="col-span-3">
            <div className="flex flex-row items-center gap-3 w-full mb-10">
              <span className="font-low whitespace-nowrap text-[#1e293b]">
                Drawing Started:
              </span>
              <Calendar
                value={footage}
                onChange={(e) => setFootage(e.value ?? null)}
                dateFormat="mm/dd/yy"
                showIcon
                placeholder="Select Footage Date"
                className="h-8 cs-calendar w-41"
              />
            </div>
            {/*1st table show horiontal scroll till this */}
            <MatrixPrimeTable
              data={storePlannerSecondSectionLeftColumnDefinitionData}
              colDefinitions={storePlannerSecondSectionColumns}
              leftColumnsDefs={storePlannerSecondSectionLeftColumnDefinition}
              rowColumnVisibility={storePlannerSecondSectionRowColumnVisibility}
            />

            <MatrixPrimeTable
              data={storePlannerLandlordLeftColumnDefinitionData}
              colDefinitions={storePlannerThirdSectionColumns}
              leftColumnsDefs={storePlannerLandlordLeftColumnDefinition}
              rowColumnVisibility={storePlannerThirdSectionRowColumnVisibility}
            />
          </div>
        </div>

        <div className="col-span-2 grid grid-cols-12 pl-3">
          <div className="col-span-12 flex">
            {/* Left vertical divider */}
            {/* <div className="border-l-2 border-dotted border-gray-300 mr-3"></div> */}
            <div className="border-l-2 border-dotted border-gray-300 mr-3 h-[270px]"></div>

            {/* Sections content */}
            <div className="flex-1">
              <div className="flex justify-center col-span-12 ml-10">
                Sections
              </div>
              <div className="col-span-12">
                <MatrixPrimeTable
                  data={storePlannerLastSectionLeftColumnDefinitions}
                  colDefinitions={storePlannerLastSectionColumns}
                  leftColumnsDefs={storePlannerLastSectionLeftColumnDefinitions}
                />
              </div>
            </div>
          </div>
          <div className="col-span-12 grid grid-cols-10 gap-4">
            <div className="col-span-5">
              <label
                htmlFor="status"
                className="text-sm text-[#1e293b] mr-2 w-24"
              >
                Status:
              </label>
              <Dropdown
                id="status"
                className="h-8 text-xs w-full"
                value={status}
                options={[]}
              />
            </div>

            <div className="col-span-5">
              <span className="font-low whitespace-nowrap text-[#1e293b] text-sm">
                Approved:
              </span>
              <Calendar
                value={salesSF}
                onChange={(e) => setSalesSF(e.value ?? null)}
                dateFormat="mm/dd/yy"
                showIcon
                placeholder="Select Sales SF Date"
                className="w-full h-8 cs-calendar"
              />
            </div>

            <div className="col-span-5">
              <label
                htmlFor="status"
                className="text-sm text-[#1e293b] mr-2 w-24 "
              >
                Cash Wrap Location:
              </label>
              <Dropdown
                id="status"
                className="h-8 text-xs w-full"
                value={status}
                options={[]}
              />
            </div>

            <div className="col-span-5">
              <label
                htmlFor="status"
                className="text-sm text-[#1e293b] mr-2 w-24"
              >
                Cash Wrap Size:
              </label>
              <Dropdown
                id="status"
                className="h-8 text-xs w-full"
                value={status}
                options={[]}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default StorePlanner;
