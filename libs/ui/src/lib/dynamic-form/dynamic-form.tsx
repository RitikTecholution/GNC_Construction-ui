import React, { forwardRef, useImperativeHandle } from "react";
import { useForm } from "@tanstack/react-form";
import CommonButton from "../common-ui/CommonButon";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";

export type FieldType = "text" | "select" | "number";

export type SelectAction = {
  label: string;
  icon: string;
  iconClickCallback?: () => void;
};

export type SelectOption = {
  label?: string;
  value: string;
  icon: string;
  iconClickCalback?: (value: string) => void;
};

export type FormFieldConfig = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  helperText?: string;
  options?: string[] | SelectOption[];
  colSpan?: number;
  rowSpan?: 1 | 2;
  disabled?: boolean;
  marginBottom?: 2;
};

export interface ProjectDetailsData {
  estimationNumber: number;
  siteNumber: number;
  siteName: string;
  city: string;
  stateCode: string;
  stateName: string;
  categoryCode: string;
  country: string;
  projectManagerInitials: string;
  projectManagerFullName: string;
  locationCode: string;
  locationName: string;
  categoryName: string;
  spaceConditionCode: string;
  spaceConditionName: string;
  duration: number;
  factor: number;
  footage: number;
  length: number;
  width: number;
  exitLights: number;
}


type DynamicFormProps = {
  fields: FormFieldConfig[];
  onSubmit: (values: Record<string, string>) => void;
  submitButtonText?: string;
  data: ProjectDetailsData | any;
};

export const DynamicForm = forwardRef(function DynamicForm(
  { fields, data, onSubmit, submitButtonText = "Submit" }: DynamicFormProps,
  ref
) {
  const form = useForm({
    defaultValues: fields.reduce((acc, field) => {
      acc[field.name] = data[field.name];
      return acc;
    }, {} as Record<string, string>),

    onSubmit: async ({ value }) => {
      onSubmit(value);
    },
  });

  // ✅ Expose getFormData to parent
  useImperativeHandle(ref, () => ({
    getFormData: () => {
      return form.state.values;
    },
  }));

  return (
    <div className="bg-orange-50 shadow-md rounded-md border border-orange-200 p-7">
      <h2 className="text-2xl font-semibold mb-6">Project Details</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4"
      >
        {fields.map((field) => {
          const colSpan = Math.min(Math.max(field.colSpan ?? 2, 1), 8);
          const fieldHeight = field.rowSpan === 2 ? "h-16" : "h-12";
          const fieldDisabled = !!field.disabled;
          const projectNumberField = field.marginBottom === 2 ? "mb-2" : "";

          return (
            <form.Field
              key={field.name}
              name={field.name}
              validators={{
                onChange: field.required
                  ? ({ value }) =>
                      !value
                        ? `${field.label.replace("*", "")} is required.`
                        : undefined
                  : undefined,
              }}
              children={(fieldState) => (
                <div
                  className={`col-span-${colSpan} ${projectNumberField ?? ""}`}
                >
                  <label
                    className="block text-sm font-medium mb-1"
                    htmlFor={field.name}
                  >
                    {field.label}
                  </label>

                  {field.type === "select" ? (
                    <Dropdown
                      id={field.name}
                      value={fieldState.state.value}
                      onChange={(e) => fieldState.handleChange(e.value)}
                      options={
                        field.options?.map((opt) =>
                          typeof opt === "string"
                            ? { label: opt, value: opt }
                            : { label: opt.label, value: opt.value }
                        ) || []
                      }
                      className={
                        "flex items-center w-full text-sm py-2 px-3 " +
                        fieldHeight
                      }
                    />
                  ) : (
                    <InputText
                      disabled={fieldDisabled}
                      id={field.name}
                      className={
                        "p-inputtext-sm w-full bg-white border border-gray-300 rounded-md px-3 py-2 " +
                        fieldHeight
                      }
                      value={fieldState.state.value}
                      onChange={(e) => fieldState.handleChange(e.target.value)}
                      placeholder={field.placeholder || ""}
                    />
                  )}

                  {fieldState.state.meta.errors?.[0] && (
                    <p className="text-red-500 text-sm mt-1">
                      {fieldState.state.meta.errors[0]}
                    </p>
                  )}

                  {field.helperText && (
                    <p className="text-sm text-gray-500 mt-1">
                      {field.helperText}
                    </p>
                  )}
                </div>
              )}
            />
          );
        })}

        {/* Submit button (optional) */}
        <div className="col-span-2 md:col-span-4 lg:col-span-8 text-right mt-4">
        </div>
      </form>
    </div>
  );
});
