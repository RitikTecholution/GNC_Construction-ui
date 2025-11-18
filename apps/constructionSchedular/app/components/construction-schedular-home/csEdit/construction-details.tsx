import React from "react";
import { useForm } from "@tanstack/react-form";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Checkbox } from "primereact/checkbox";
import { CommonButton } from "@libs/ui";

export const constructionInfoFields = [
  { label: "Approved", type: "text", name: "approved" },
  { label: "Contact Sheeet", type: "text", name: "contactSheet" },
  {
    label: "Fixture Relocation",
    type: "checkbox",
    name: "fixtureRelocation",
    colspan: 3,
  },
  { label: "Lease Status", type: "text", name: "leaseStatus" },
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
  { label: "Lease Signed", type: "text", name: "leaseSigned" },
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
    label: "Franchise Intrest",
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
  { label: "Grand Open", type: "text", name: "grandOpen" },
  { label: "Sign", type: "checkbox", name: "sign", colspan: 3 },
  { type: "empty" },
  { type: "empty" },
  { label: "Smoothie Bar", type: "checkbox", name: "smoothieBar", colspan: 3 },
];

export default function SiteConstructionDetails() {
  const form = useForm({
    defaultValues: {} as any,
    onSubmit: async ({ value }) => console.log("Form Values:", value),
  });

  return (
    <div className="w-full overflow-x-auto p-6 bg-[#dce9f9] flex rounded-lg">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="flex gap-4 min-w-[1400px] col-span-5 col-span-1 col-span-2 col-span-3 col-span-4 col-span-6 col-span-7 col-span-8 col-span-9 col-span-10 col-span-11 col-span-12"
      >
        {/* === Section 1 / Sidebar === */}
        <div className="w-48 bg-[#dce9f9] rounded-md p-4 flex flex-col justify-between shadow-md">
          <div className="flex flex-col items-center gap-3 w-full">
            <div className="bg-white w-full h-20 flex items-center justify-center text-3xl font-semibold rounded-md">
              1/5
            </div>

            <InputText
              className="w-full text-center text-sm rounded-md"
              defaultValue="4337-1"
            />

            <Dropdown
              value="D Format"
              options={[{ label: "‘D’ Format", value: "D Format" }]}
              className="w-full text-xs h-8 items-center"
            />
            <Dropdown
              value="New"
              options={[{ label: "New", value: "New" }]}
              className="w-full text-xs h-8 items-center"
            />
            <Dropdown
              value="Alive"
              options={[{ label: "Alive", value: "Alive" }]}
              className="w-full text-xs h-8 items-center"
            />

            <div className="flex justify-between gap-2 mt-4">
              {["pi pi-chevron-left", "pi pi-chevron-right", "pi pi-plus"].map(
                (icon) => (
                  <CommonButton
                    key={icon}
                    icon={icon}
                    className="w-8 h-8 bg-white rounded flex items-center justify-center text-lg"
                    onClick={() => console.log(`${icon} clicked`)}
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* === Section 2–4 Dynamic Fields === */}
        <div className="grid grid-cols-13 gap-x-2 gap-y-4">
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
                    className="text-sm text-gray-700 text-right pr-2 min-w-32"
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
        <div className="border-l-2 border-dotted border-gray-400 h-100 mx-4"></div>
        {/* === Section 5: Static Fields === */}
        <div className="mt-2 bg-[#dce9f9] rounded-md grid grid-cols-4 ">
          {/* Turnover */}
          <div className="flex items-center col-span-4">
            <label className="w-24 text-sm text-gray-700 text-right mr-2">
              Turnover:
            </label>
            <form.Field
              name="turnover"
              children={(fld) => (
                <InputText
                  className="flex-1 h-8 text-xs"
                  value={fld.state.value ?? ""}
                  onChange={(e) => fld.handleChange(e.target.value)}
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
              className="flex items-center col-span-4 mt-3 ml-[7rem]"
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
          <div className="flex items-center col-span-2">
            <label className="w-24 text-sm text-gray-700 text-right mr-2">
              LS to TO:
            </label>
            <form.Field
              name="lsToTo"
              children={(fld) => (
                <InputText
                  className="w-16 h-8 text-xs"
                  value={fld.state.value ?? ""}
                  onChange={(e) => fld.handleChange(e.target.value)}
                />
              )}
            />
          </div>
          <div className="flex items-center col-span-2">
            <label className="ml-2 w-20 text-sm text-gray-700 text-right mr-2">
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
                <InputText
                  className="flex-1 h-8 text-xs"
                  value={fld.state.value ?? ""}
                  onChange={(e) => fld.handleChange(e.target.value)}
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
                <InputText
                  className="flex-1 h-8 text-xs"
                  value={fld.state.value ?? ""}
                  onChange={(e) => fld.handleChange(e.target.value)}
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
                <InputText
                  className="flex-1 h-8 text-xs"
                  value={fld.state.value ?? ""}
                  onChange={(e) => fld.handleChange(e.target.value)}
                />
              )}
            />
          </div>

          {/* Actual Open */}
          <div className="flex items-center col-span-4 mt-3 ml-[7rem]">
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
