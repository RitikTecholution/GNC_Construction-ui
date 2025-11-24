import React, { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Checkbox } from "primereact/checkbox";
import { CommonButton } from "@libs/ui";
import { Calendar } from "primereact/calendar";

export const constructionInfoFields = [
  { label: "Approved", type: "text", name: "approved" },
  { label: "Contact Sheet", type: "date", name: "contactSheet" },
  {
    label: "Fixture Relocation",
    type: "checkbox",
    name: "fixtureRelocation",
    colspan: 3,
  },
  { label: "Lease Status", type: "dropdown", name: "leaseStatus" },
  {
    label: "Distributon",
    type: "dropdown",
    name: "distributon",
    options: [
      { label: "Signed", value: "signed" },
      { label: "Pending", value: "pending" },
    ],
  },
  { label: "Inventory", type: "checkbox", name: "inventory", colspan: 3 },
  { label: "Lease Signed", type: "date", name: "leaseSigned" },
  {
    label: "Space Condition",
    type: "dropdown",
    name: "spaceCondition",
    options: [
      { label: "Signed", value: "signed" },
      { label: "Pending", value: "pending" },
    ],
  },
  {
    label: "Franchise Interest",
    type: "checkbox",
    name: "franchiseIntrest",
    colspan: 3,
  },
  {
    label: "Actual Lease Signed",
    type: "checkbox",
    name: "actualLeaseSigned",
    addMargin: true,
  },
  {
    label: "Project Manager",
    type: "dropdown",
    name: "projectManager",
    options: [
      { label: "Signed", value: "signed" },
      { label: "Pending", value: "pending" },
    ],
  },
  {
    label: "Franchise Signed",
    type: "checkbox",
    name: "franchiSigned",
    colspan: 3,
  },
  {
    label: "Paralegal",
    type: "dropdown",
    name: "paralegal",
    options: [
      { label: "Option 1", value: "opt1" },
      { label: "Option 2", value: "opt2" },
    ],
  },
  {
    label: "Store Planner",
    type: "dropdown",
    name: "storePlanner",
    options: [
      { label: "Option 1", value: "opt1" },
      { label: "Option 2", value: "opt2" },
    ],
  },
  { label: "Open-Close", type: "checkbox", name: "openClose", colspan: 3 },
  {
    label: "Representative",
    type: "dropdown",
    name: "representative",
    options: [
      { label: "Option 1", value: "opt1" },
      { label: "Option 2", value: "opt2" },
    ],
  },
  { label: "Appropriation", type: "text", name: "appropriation" },
  {
    label: "Lifestyle Center",
    type: "checkbox",
    name: "lifestyleCenter",
    colspan: 3,
  },
  {
    label: "Land Lord Required",
    type: "checkbox",
    name: "landLordRequired",
    addMargin: true,
  },
  { label: "Dead or Hold", type: "text", name: "deadOrHold" },
  {
    label: "Natural Disaster",
    type: "checkbox",
    name: "naturalDisaster",
    colspan: 3,
  },
  {
    label: "New Development",
    type: "checkbox",
    name: "newDevelopment",
    addMargin: true,
  },
  { label: "Grand Open", type: "date", name: "grandOpen" },
  { label: "Sign", type: "checkbox", name: "sign", colspan: 3 },
  { type: "empty" },
  { type: "empty" },
  { label: "Smoothie Bar", type: "checkbox", name: "smoothieBar", colspan: 3 },
];

export default function SiteConstructionDetails() {
  const [salesSF, setSalesSF] = useState<Date | null>(null);
  const form = useForm({
    defaultValues: {} as any,
    onSubmit: async ({ value }) => console.log("Form Values:", value),
  });

  return (
    <div className="w-full overflow-x-auto p-3 bg-[#dce9f9] flex rounded-lg border-1 border-blue-300">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="flex gap-4 min-w-[1400px] col-span-5 col-span-1 col-span-2 col-span-3 col-span-4 col-span-6 col-span-7 col-span-8 col-span-9 col-span-10 col-span-11 col-span-12"
      >
        {/* === Section 1 / Sidebar === */}
        <div className="w-48 bg-[#bcd2f0] rounded-md p-4 flex flex-col justify-between">
          <div className="flex flex-col items-center gap-2 w-full">
            {/* <div className="bg-white w-full h-20 flex items-center justify-center text-3xl font-semibold rounded-md">
              1/5
            </div> */}
            <div className="bg-white w-full h-20 flex items-center justify-center rounded-md">
              <span className="text-4xl font-semibold">1</span>
              <span className="text-2xl font-semibold h-6">/</span>
              <span className="text-xl font-semibold mt-4">5</span>
            </div>

            <InputText
              className="w-full flex items-center justify-center text-center rounded-md font-semibold text-4xl"
              defaultValue="4337-1"
            />

            <Dropdown
              value="D Format"
              options={[{ label: "‘D’ Format", value: "D Format" }]}
              className="w-full text-xs h-8 items-center text-neutral-700"
            />
            <Dropdown
              value="New"
              options={[{ label: "New", value: "New" }]}
              className="w-full text-xs h-8 items-center text-neutral-700"
            />
            <Dropdown
              value="Alive"
              options={[{ label: "Alive", value: "Alive" }]}
              className="w-full text-xs h-8 items-center text-neutral-700"
            />

            <div className="flex justify-between gap-2 mt-4">
              {["pi pi-chevron-left", "pi pi-chevron-right", "pi pi-plus"].map(
                (icon) => (
                  <CommonButton
                    key={icon}
                    icon={icon}
                    className="w-11 h-10 bg-white rounded flex items-center justify-center text-lg"
                    onClick={() => console.log(`${icon} clicked`)}
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* === Section 2–4 Dynamic Fields === */}
        <div className="grid grid-cols-13 gap-x-5 gap-y-4">
          {constructionInfoFields.map((field, index) => {
            // if (field.type === "empty") {
            //   return <div key={`empty-${index}`} />;
            // }

            const fieldName = field.name || "";

            return (
              <div
                key={fieldName}
                className={`flex items-center col-span-${field.colspan || 5}`}
              >
                {field.type !== "checkbox" && (
                  <label
                    htmlFor={fieldName}
                    className="text-sm text-[#1e293b] text-right pr-2 min-w-32"
                  >
                    {field.label}:
                  </label>
                )}

                {/* === Field Types === */}
                {field.type === "text" && (
                  <form.Field
                    name={fieldName}
                    children={(fld) => (
                      <InputText
                        id={fieldName}
                        value={fld.state.value ?? ""}
                        onChange={(e) => fld.handleChange(e.target.value)}
                        className="w-full h-8 text-xs"
                      />
                    )}
                  />
                )}

                {field.type === "dropdown" && (
                  <form.Field
                    name={fieldName}
                    children={(fld) => (
                      <Dropdown
                        id={fieldName}
                        className="w-full h-8 text-xs items-center"
                        value={fld.state.value ?? ""}
                        options={field.options || []}
                        onChange={(e) => fld.handleChange(e.value)}
                      />
                    )}
                  />
                )}

                {field.type === "date" && (
                  <form.Field
                    name={fieldName}
                    children={(fld) => (
                      <Calendar
                        value={salesSF}
                        onChange={(e) => setSalesSF(e.value ?? null)}
                        dateFormat="mm/dd/yy"
                        showIcon
                        placeholder="Select Sales SF Date"
                        className="cs-calendar w-50 h-8"
                      />
                    )}
                  />
                )}

                {field.type === "checkbox" && (
                  <div
                    className={`${
                      field.addMargin ? "ml-32" : ""
                    } flex items-center gap-2`}
                  >
                    <form.Field
                      name={fieldName}
                      children={(fld) => (
                        <>
                          <Checkbox
                            inputId={fieldName}
                            checked={!!fld.state.value}
                            onChange={(e) => fld.handleChange(!!e.checked)}
                          />
                          <label
                            htmlFor={fieldName}
                            className="ml-2 text-sm text-gray-700"
                          >
                            {field.label}
                          </label>
                        </>
                      )}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {/* verticall divider */}
        <div className="border-l-2 border-dotted border-gray-400 border-opacity-90 h-100 mx-4"></div>
        {/* === Section 5: Static Fields === */}
        <div className="mt[-1] bg-[#dce9f9] rounded-md grid grid-cols-4 ">
          {/* Turnover */}
          <div className="flex items-center col-span-4">
            <label className="w-24 text-sm text-gray-700 text-right mr-2">
              Turnover:
            </label>
            <form.Field
              name="turnover"
              children={(fld) => (
                <Calendar
                  value={salesSF}
                  onChange={(e) => setSalesSF(e.value ?? null)}
                  dateFormat="mm/dd/yy"
                  showIcon
                  placeholder="Select Sales SF Date"
                  className="cs-calendar w-50 h-8"
                />
              )}
            />
          </div>

          {/* Checkboxes */}
          {[
            { name: "actualTurnover", label: "Actual Turnover" },
            { name: "verifiedTurnover", label: "Verified Turnover" },
            { name: "baseOnPermits", label: "Base on Permits" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center col-span-4 mt-3 ml-25"
            >
              <form.Field
                name={item.name}
                children={(fld) => (
                  <>
                    <Checkbox
                      inputId={item.name}
                      checked={!!fld.state.value}
                      onChange={(e) => fld.handleChange(!!e.checked)}
                    />
                    <label
                      htmlFor={item.name}
                      className="text-sm text-gray-700 ml-2"
                    >
                      {item.label}
                    </label>
                  </>
                )}
              />
            </div>
          ))}

          {/* LS to TO & TO to RS */}
          <div className="flex items-center col-span-2 col-start-1">
          <label className="w-24 text-sm text-gray-700 text-right mr-2">
              LS to TO:
            </label>
            <form.Field
              name="lsToTo"
              children={(fld) => (
                <InputText
                  className="w-18 h-8 text-xs ml-3"
                  value={fld.state.value ?? ""}
                  onChange={(e) => fld.handleChange(e.target.value)}
                />
              )}
            />
          </div>
          <div className="flex items-center col-span-2">
            <label className="ml-1 w-16 text-sm text-gray-700 text-right mr-2">
              TO to RS:
            </label>
            <form.Field
              name="toToRs"
              children={(fld) => (
                <InputText
                  className="w-16 h-8 text-xs"
                  value={fld.state.value ?? ""}
                  onChange={(e) => fld.handleChange(e.target.value)}
                />
              )}
            />
          </div>

          {/* Rent Start */}
          <div className="flex items-center col-span-4">
            <label className="w-24 text-sm text-gray-700 text-right mr-2">
              Rent Start:
            </label>
            <form.Field
              name="rentStart"
              children={(fld) => (
                <Calendar
                  value={salesSF}
                  onChange={(e) => setSalesSF(e.value ?? null)}
                  dateFormat="mm/dd/yy"
                  showIcon
                  placeholder="Select Sales SF Date"
                  className="cs-calendar w-50 h-8"
                />
              )}
            />
          </div>

          {/* Hard Rent */}
          <div className="flex items-center col-span-4">
            <label className="w-24 text-sm text-gray-700 text-right mr-2">
              Hard Rent:
            </label>
            <form.Field
              name="hardRent"
              children={(fld) => (
                <Calendar
                  value={salesSF}
                  onChange={(e) => setSalesSF(e.value ?? null)}
                  dateFormat="mm/dd/yy"
                  showIcon
                  placeholder="Select Sales SF Date"
                  className="cs-calendar w-50 h-8"
                />
              )}
            />
          </div>

          {/* Open */}
          <div className="flex items-center col-span-4">
            <label className="w-24 text-sm text-gray-700 text-right mr-2">
              Open:
            </label>
            <form.Field
              name="open"
              children={(fld) => (
                <Calendar
                  value={salesSF}
                  onChange={(e) => setSalesSF(e.value ?? null)}
                  dateFormat="mm/dd/yy"
                  showIcon
                  placeholder="Select Sales SF Date"
                  className="cs-calendar w-50 h-8"
                />
              )}
            />
          </div>

          {/* Actual Open */}
          <div className="flex items-center col-span-4 mt-3 ml-[6.4rem]">
            <form.Field
              name="actualOpen"
              children={(fld) => (
                <>
                  <Checkbox
                    inputId="actualOpen"
                    checked={!!fld.state.value}
                    onChange={(e) => fld.handleChange(!!e.checked)}
                  />
                  <label
                    htmlFor="actualOpen"
                    className="text-sm text-gray-700 ml-2"
                  >
                    Actual Open
                  </label>
                </>
              )}
            />
          </div>
        </div>
      </form>
    </div>
  );
}
