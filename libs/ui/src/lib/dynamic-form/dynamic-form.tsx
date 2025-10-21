import React, { forwardRef, useImperativeHandle, useState } from "react";
import { useForm } from "@tanstack/react-form";
import CommonButton from "../common-ui/CommonButon";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import AddProjectManagerDialog from "../popup-card/popup-card";
import { toast } from "react-hot-toast";
import { Dialog } from "primereact/dialog";
// eslint-disable-next-line @nx/enforce-module-boundaries
import { useAuthStore } from "@libs/store";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";

export type FieldType = "text" | "select" | "number";

export type SelectOption = {
  countryName: any;
  label?: string;
  value: string;
  icon?: string;
  name?: string;
  code?: string;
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
  readonly?: boolean;
  marginBottom?: 2;
  countryName?: string;
  countryCode?: string | number; // Optional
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
  submitButtonText?: string;
  data: ProjectDetailsData | any;
  dropdownsData: any;
  onChangeCallback: any;
  enableSave: any;
};

export const DynamicForm = forwardRef(function DynamicForm(
  {
    fields,
    data,
    submitButtonText = "Submit",
    dropdownsData,
    onChangeCallback,
    enableSave,
  }: DynamicFormProps,
  ref
) {
  const [dirtyFields, setDirtyFields] = useState<Set<string>>(new Set());
  const [showAddPMDialog, setShowAddPMDialog] = useState(false);
  const apiBaseUrl = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedOption, setSelectedOption] = useState<{
    label: string;
    value: string;
  } | null>(null);
  const EditedArr = data.edited || [];

  const form = useForm({
    defaultValues: fields.reduce((acc, field) => {
      const fieldValue = data?.[field.name] ?? "";

      // Special handling for project managers
      if (
        field.name === "projectManagerFullName" &&
        dropdownsData?.projectManagers
      ) {
        const matched = dropdownsData.projectManagers.find(
          (pm: any) => pm.fullName === fieldValue
        );
        acc[field.name] = matched?.initials ?? fieldValue;
      }

      // Generic select handling
      else if (field.type === "select" && Array.isArray(field.options)) {
        const matchedOption = field.options.find((opt) =>
          typeof opt === "string"
            ? opt === fieldValue
            : opt.code === fieldValue || opt.name === fieldValue
        );
        acc[field.name] =
          typeof matchedOption === "string"
            ? matchedOption
            : matchedOption?.code ?? fieldValue;
      }

      // Non-select fields
      else {
        acc[field.name] = fieldValue;
      }

      return acc;
    }, {} as Record<string, string>),
  });

  // Expose functions to parent via ref
  useImperativeHandle(ref, () => ({
    getFormData: () => {
      return form.state.values;
    },
    getDirtyFields: () => {
      return Array.from(dirtyFields);
    },
    getChangedValues: () => {
      const values = form.state.values;
      const changed: Record<string, string> = {};

      Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          changed[key] = value;
        }
      });

      return changed;
    },
  }));

  const callApi = async (
    method: "GET" | "POST" | "PATCH" | "DELETE",
    url: string,
    data?: object | null,
    params?: object,
    headers?: object
  ) => {
    const { user } = useAuthStore.getState();
    console.log("user12", user);

    const token = user?.accessToken || sessionStorage.getItem("csrf");

    return axios({
      method,
      url,
      data: data ?? null,
      params,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
    });
  };

  const queryClient = useQueryClient();

  const handleDelete = async (option: { label: string; value: string }) => {
    try {
      await callApi(
        "PATCH",
        `${apiBaseUrl}/estimations/project-manager/deactivate`,
        { initials: option.value }
      );

      // Remove from dropdownsData
      dropdownsData.projectManagers = dropdownsData.projectManagers.filter(
        (pm: any) => pm.initials !== option.value
      );

      // Also update form field if the deleted PM is selected
      if (form.state.values.projectManagerInitials === option.value) {
        form.setFieldValue("projectManagerInitials", "");
        form.setFieldValue("projectManagerFullName", "");
      }

      setDirtyFields((prev) => {
        const updated = new Set(prev);
        updated.add("projectManagerInitials");
        updated.add("projectManagerFullName");
        return updated;
      });

      onChangeCallback?.();

      toast.success(`Project Manager "${option.label}" has been deactivated.`);
      // Trigger refetch of dropdowns data
      console.log("dropdown API")
      await queryClient.invalidateQueries({ queryKey: ["dropdowns"] });
    } catch (error) {
      console.error(error);
      toast.error("Error deactivating project manager. Please try again.");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#FFF7ED", // bg-orange-50
        boxShadow: "0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)", // shadow-md approximation
        borderRadius: "0.375rem", // rounded-md
        border: "1px solid #FED7AA", // border-orange-200
        padding: "1.75rem", // p-7 (28px)
      }}
    >
      <h2 className="text-2xl font-semibold mb-6">Project Details</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4"
      >
        <fieldset disabled={!enableSave} className="contents">
          {fields.map((field) => {
            const colSpan = Math.min(Math.max(field.colSpan ?? 2, 1), 8);
            const fieldHeight = field.rowSpan === 2 ? "h-16" : "h-12";
            const fieldDisabled = !!field.readonly;
            const marginBottom = field.marginBottom === 2 ? "mb-2" : "";
            const isNumberField = (field: FormFieldConfig) =>
              field.type === "number";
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
                  <div className={`col-span-${colSpan} ${marginBottom}`}>
                    <label
                      className="block text-sm font-medium mb-1"
                      htmlFor={field.name}
                    >
                      {field.label === "Duration*" ? "Duration(Weeks)*" : field.label}
                    </label>

                    {field.type === "select" ? (
                      <Dropdown
                        id={field.name}
                        value={fieldState.state.value}
                        onChange={(e) => {
                          const selectedValue = e.value;

                          // Handle special case for "Add Project Manager"
                          if (
                            field.name === "projectManagerInitials" &&
                            selectedValue === "add_pm"
                          ) {
                            setShowAddPMDialog(true);
                            return;
                          }

                          fieldState.handleChange(selectedValue);
                          setDirtyFields((prev) => {
                            const updated = new Set(prev);
                            updated.add(field.name);
                            return updated;
                          });

                          // Auto-populate country if state is selected
                          if (field.name === "stateCode") {
                            const selectedOption = field.options?.find(
                              (opt) =>
                                typeof opt !== "string" &&
                                opt.code === selectedValue
                            ) as SelectOption;

                            if (selectedOption?.countryName) {
                              form.setFieldValue(
                                "country",
                                selectedOption.countryName
                              );
                            }
                          }

                          onChangeCallback();
                        }}
                        options={[
                          // Only add this special option for the projectManagerInitials field
                          ...(field.name === "projectManagerInitials"
                            ? [
                                {
                                  label: " Add Project Manager",
                                  value: "add_pm",
                                },
                              ]
                            : []),
                          ...(field.options?.map((opt) =>
                            typeof opt === "string"
                              ? { label: opt, value: opt }
                              : {
                                  label: opt.name,
                                  value: opt.code,
                                  countryName: (opt as any).countryName, // For auto-fill
                                }
                          ) || []),
                        ]}
                        itemTemplate={(option) => {
                          const isAddOption = option.value === "add_pm";
                          const isPMField =
                            field.name === "projectManagerInitials";

                          return (
                            <div
                              className="flex items-center justify-between"
                              style={{ width: "100%" }}
                            >
                              <span
                                className={`truncate flex-1 ${
                                  option.value === "add_pm"
                                    ? "text-blue-500 font-medium cursor-pointer"
                                    : ""
                                }`}
                              >
                                {option.label}
                              </span>

                              {/* Show delete icon ONLY for PM dropdown and not on 'Add PM' */}
                              {isPMField && !isAddOption && (
                                <span
                                  className="text-red-500 cursor-pointer ml-2 flex-shrink-0"
                                  style={{
                                    position: "absolute",
                                    marginLeft: "93%",
                                  }}
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setSelectedOption(option);
                                    setShowConfirm(true);
                                  }}
                                >
                                  <i className="pi pi-trash" title="Delete" />
                                </span>
                              )}
                            </div>
                          );
                        }}
                        virtualScrollerOptions={{ itemSize: 56 }}
                        className={
                          "flex items-center w-full text-sm py-2 px-3 " +
                          fieldHeight
                        }
                        readOnly={fieldDisabled}
                        disabled={!enableSave || field.readonly}
                      />
                    ) : (
                      <InputText
                        readOnly={field.readonly}
                        id={field.name}
                        style={{
                          fontSize: "0.875rem",
                          width: "100%",
                          backgroundColor: EditedArr.includes(field.name)
                            ? "#E0F2FE"
                            : "#FFFFFF", // cyan tint
                          borderColor: EditedArr.includes(field.name)
                            ? "#0EA5E9"
                            : "#D1D5DB",
                          borderWidth: "1px",
                          borderStyle: "solid",
                          borderRadius: "0.5rem",
                          padding: "0.5rem 0.75rem",
                          height: fieldHeight,
                          outline: "none",
                          boxShadow: EditedArr.includes(field.name)
                            ? "0 0 6px rgba(14,165,233,0.4)"
                            : "none",
                          transition: "all 0.25s ease-in-out",
                        }}
                        // className={`p-inputtext-sm w-full ${EditedArr.includes(field.name) ? "bg-blue-400 border-blue-300" : "bg-green-200 border-gray-300"} rounded-md px-3 py-2 ${fieldHeight}`}
                        value={fieldState.state.value}
                        onChange={(e) => {
                          fieldState.handleChange(e.target.value);
                          setDirtyFields((prev) =>
                            new Set(prev).add(field.name)
                          );
                        }}
                        onKeyDown={(e) => {
                          if (isNumberField(field)) {
                            const allowed = [
                              "Backspace",
                              "Tab",
                              "ArrowLeft",
                              "ArrowRight",
                              "Delete",
                            ];
                            if (
                              !/^[0-9]$/.test(e.key) &&
                              !allowed.includes(e.key)
                            ) {
                              e.preventDefault();
                            }
                          }
                        }}
                        onPaste={(e) => {
                          if (isNumberField(field)) {
                            const pasted = e.clipboardData.getData("Text");
                            if (!/^\d+$/.test(pasted)) e.preventDefault();
                          }
                        }}
                        inputMode={isNumberField(field) ? "numeric" : undefined}
                        placeholder={field.placeholder || ""}
                      />
                    )}

                    {fieldState.state.meta.errors?.[0] && (
                      <p className="text-red-500 text-sm mt-1">
                        {String(fieldState.state.meta.errors[0])}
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
        </fieldset>
        {/* Submit button (optional) */}
        {submitButtonText && (
          <div className="col-span-2 md:col-span-4 lg:col-span-8 text-right mt-4"></div>
        )}
      </form>

      <AddProjectManagerDialog
        visible={showAddPMDialog}
        onClose={() => setShowAddPMDialog(false)}
        onSave={(fullName, initials) => {
          // Add the new manager to dropdownsData
          const newPM = { fullName, initials: initials };
          dropdownsData.projectManagers = [
            ...dropdownsData.projectManagers,
            newPM,
          ];

          // Update form field
          form.setFieldValue("projectManagerFullName", initials);
          setDirtyFields((prev) => new Set(prev).add("projectManagerFullName"));

          // Call external onChange callback
          onChangeCallback?.();
        }}
      />
      <Dialog
        header="Confirm Deletion"
        visible={showConfirm}
        onHide={() => setShowConfirm(false)}
        draggable={false}
        modal
        dismissableMask={false}
        style={{
          width: "32rem",
          zIndex: 1100,
          position: "relative",
          padding: "0", // reset any inherited padding
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)",
          borderRadius: "8px"
        }}
        headerStyle={{
          padding: "1.5rem 1.5rem 1rem 1.5rem",
          fontSize: "1.1rem"
        }}
        contentStyle={{
          padding: "0 1.5rem 1.5rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem"
        }}
        footer={
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "1.25rem",
              marginTop: "1.5rem"
            }}
          >
            <button
              onClick={() => setShowConfirm(false)}
              style={{
                padding: "8px 16px",
                fontSize: "0.875rem",
                backgroundColor: "#F1F5F9",
                color: "black",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (selectedOption) handleDelete(selectedOption);
                setShowConfirm(false);
              }}
              style={{
                padding: "8px 16px",
                fontSize: "0.875rem",
                backgroundColor: "#c2152e",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"
              }}
            >
              Delete
            </button>
          </div>
        }
      >
        <p style={{ fontSize: "1rem", color: "#374151" }}>
          Are you sure you want to deactivate{" "}
          <strong>{selectedOption?.label}</strong>?
        </p>
      </Dialog>
    </div>
  );
});
