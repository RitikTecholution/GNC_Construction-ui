import { FormFieldConfig } from "@libs/ui";
import {
  mockStates,
  mockProjectManagers,
  mockLocations,
  mockSpaceConditions,
} from "../../components/mock-data";
import { useApi } from "../../components/project-cost-estimator/edit/api";

export const PROJECT_DETAILS_DEFINITION: FormFieldConfig[] = [
  {
    name: "estimationNumber",
    label: "",
    placeholder: "",
    required: false,
    type: "number",
    colSpan: 1,
    rowSpan: 2,
    readonly: true,
    marginBottom: 2,
  },
  {
    name: "siteNumber",
    label: "Site number",
    placeholder: "",
    required: false,
    type: "number",
    colSpan: 1,
  },
  {
    name: "siteName",
    label: "Site Name*",
    placeholder: "",
    required: true,
    type: "text",
    colSpan: 2,
  },
  {
    name: "city",
    label: "City*",
    required: true,
    type: "text",
    colSpan: 2,
  },
  {
    name: "stateCode",
    label: "State*",
    required: true,
    type: "select",
    options: [],
    colSpan: 2,
  },
  {
    name: "country",
    label: "Country*",
    required: true,
    type: "text",
    colSpan: 2,
    readonly: true,
  },
  {
    name: "projectManagerInitials",
    label: "Project Manager*",
    required: true,
    type: "select",
    options: [],
    colSpan: 2,
  },
  {
    name: "locationCode",
    label: "Location*",
    required: true,
    type: "select",
    options: [],
    colSpan: 2,
  },
  {
    name: "categoryCode",
    label: "Category*",
    required: true,
    type: "select",
    colSpan: 2,
  },
  {
    name: "spaceConditionCode",
    label: "Space Condition*",
    required: true,
    type: "select",
    options: [],
    colSpan: 2,
  },
  {
    name: "duration",
    label: "Duration(Weeks)*",
    required: true,
    type: "number",
    colSpan: 1,
  },
  {
    name: "factor",
    label: "Factor",
    required: true,
    type: "number",
    colSpan: 1,
  },
  {
    name: "footage",
    label: "Footage*",
    required: true,
    type: "number",
    colSpan: 1,
  },
  {
    name: "length",
    label: "Length*",
    required: true,
    type: "number",
    colSpan: 1,
  },
  {
    name: "width",
    label: "Width*",
    required: true,
    type: "number",
    colSpan: 1,
  },
  {
    name: "exitLights",
    label: "Exit Lights*",
    required: true,
    type: "number",
    colSpan: 1,
  },
];

// dropdown data for project details

export function injectDropdownOptions(
  fields: FormFieldConfig[],
  dropdownsData: Record<string, any>,
  initialData?: Record<string, any> //
): FormFieldConfig[] {
  const mapping: Record<string, string> = {
    stateCode: "states",
    projectManagerInitials: "projectManagers",
    locationCode: "locations",
    spaceConditionCode: "spaceConditions",
    categoryCode: "categories"
  };

  return fields.map((field) => {
    if (field.type === "select" && mapping[field.name]) {
      let options = dropdownsData[mapping[field.name]] || [];

      // Get existing value from API data
      const existingValue = initialData?.[field.name];

      // Handle project manager dropdown
      if (field.name === "projectManagerInitials") {
        options = options.map((pm: any) => ({
          name: pm.fullName,
          code: pm.initials,
        }));

        // Add missing option from API response
        const exists = options.some((opt: { code: any; }) => opt.code === existingValue);
        if (!exists && initialData?.projectManagerFullName) {
          options.unshift({
            name: initialData.projectManagerFullName,
            code: existingValue,
          });
        }
      } else {
        // For other dropdowns
        const exists = options.some((opt: any) => opt.code === existingValue);
        if (!exists && existingValue) {
          options.unshift({
            name: initialData?.[field.name.replace("Code", "Name")] || existingValue,
            code: existingValue,
          });
        }
      }

      return {
        ...field,
        options,
      };
    }
    return field;
  });
}

