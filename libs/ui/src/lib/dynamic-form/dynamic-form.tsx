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
  const isAdmin = useAuthStore((state) => state.isAdminRole);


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
    // console.log("user12", user);

    const token = user?.accessToken || sessionStorage.getItem("csrf");

    return axios({
      method,
      url,
      data: data ?? null,
      params,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        //  Added cache control headers 
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      // 'Pragma': 'no-cache',
      // 'Expires': '0',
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
    // If deleted PM is currently selected → pick next available one
    if (form.state.values.projectManagerInitials === option.value) {
      const deletedIndex = dropdownsData.projectManagers.findIndex(
        (pm: any) => pm.initials === option.value
      );

      // Get next PM or previous if last one
      const nextPM = dropdownsData.projectManagers[0];

      if (nextPM) {
        form.setFieldValue("projectManagerInitials", nextPM.initials);
        form.setFieldValue("projectManagerFullName", nextPM.fullName);
      } else {
        form.setFieldValue("projectManagerInitials", "");
        form.setFieldValue("projectManagerFullName", "");
      }
    }

    setDirtyFields((prev) => {
      const updated = new Set(prev);
      updated.add("projectManagerInitials");
      updated.add("projectManagerFullName");
      return updated;
    });

    onChangeCallback?.(); // it will trigger an evaluate API call and update the values for each dropdown

    toast.success(`Project Manager "${option.label}" has been deactivated.`);
    await queryClient.refetchQueries({ queryKey: ["dropdowns"] });

  } catch (error: any) {
    if (error?.response?.status === 401) {
      // Token expired — refresh via /me
      try {
        const BASE_URL = process.env.VITE_APPSEC_URL || "";
        const res = await fetch(`${BASE_URL}/api/user/me`, {
          method: "GET",
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          if (data.accessToken) {
            const { setAccessToken } = require("@libs/store").useAuthStore.getState();
            setAccessToken(data.accessToken);
            sessionStorage.setItem("pce_token", data.accessToken);

            // Retry delete after refreshing token
            try {
              await callApi(
                "PATCH",
                `${apiBaseUrl}/estimations/project-manager/deactivate`,
                { initials: option.value }
              );

              // Update UI state again
              dropdownsData.projectManagers = dropdownsData.projectManagers.filter(
                (pm: any) => pm.initials !== option.value
              );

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
              await queryClient.refetchQueries({ queryKey: ["dropdowns"] });
              return;
            } catch (retryError: any) {
              console.error("Retry failed after refreshing token:", retryError);
              toast.error("Failed to deactivate project manager after token refresh.");
              return;
            }
          }
        }
      } catch (err) {
        console.error("Failed to refresh accessToken via /me", err);
      }
    }

    console.error(error);
    toast.error("Error deactivating project manager. Please try again.");
  }
};


  return (
    <div
      style={{
        backgroundColor: "#FFEDD5", // bg-orange-100
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        borderRadius: "0.375rem", // rounded-md
        border: "1px solid #FED7AA", // border-orange-200
        padding: "1.75rem", // p-7 (28px)
      }}
    >
      <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "1.5rem" }}>
        Project Details
      </h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, minmax(0, 1fr))",
          gap: "1rem",
        }}
      >
        <fieldset disabled={!enableSave} style={{ all: "unset", display: "contents" }}>
          {fields.map((field) => {
            const colSpan = Math.min(Math.max(field.colSpan ?? 2, 1), 8);
            const fieldHeight = field.rowSpan === 2 ? "4rem" : "3rem";
            const fieldDisabled = !!field.readonly;
            const marginBottom = field.marginBottom === 2 ? "0.5rem" : "0";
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
                  <div
                    style={{
                      gridColumn: `span ${colSpan} / span ${colSpan}`,
                      marginBottom,
                    }}
                  >
                    <label
                      htmlFor={field.name}
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        marginBottom: "0.25rem",
                      }}
                    >
                      {field.label}
                    </label>

                    {field.type === "select" ? (
                      <Dropdown
                        id={field.name}
                        value={fieldState.state.value}
                        onChange={(e) => {
                          const selectedValue = e.value;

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
                        // options={[
                        //   ...(field.options?.map((opt) => {
                        //     if (typeof opt === "string") return { label: opt, value: opt };

                        //     const isPMField = field.name === "projectManagerInitials";
                        //     let disabled = false;

                        //     if (isPMField) {
                        //       const currentPM = data?.projectManagerInitials; // from getAPI

                        //       // Check if this option exists in dropdown options API
                        //       const existsInOptions = dropdownsData.projectManagers?.some(
                        //         (pm: any) => pm.initials === opt.code
                        //       );

                        //       // 🔒 If currentPM is NOT in dropdown API → disable that PM
                        //       if (!existsInOptions && opt.code === currentPM) {
                        //         disabled = true;
                        //       }
                        //     }

                        //     return {
                        //       label: opt.name,
                        //       value: opt.code,
                        //       countryName: (opt as any).countryName,
                        //       disabled, // PrimeReact respects this if you use optionDisabled="disabled"
                        //     };
                        //   }) || []),


                        // ]}
                        options={[
                          // ✅ Keep Add Project Manager option for admins
                          ...(field.name === "projectManagerInitials" && isAdmin
                            ? [{ label: " Add Project Manager", value: "add_pm" }]
                            : []),

                          ...(field.options?.map((opt) => {
                            if (typeof opt === "string") return { label: opt, value: opt };

                            const isPMField = field.name === "projectManagerInitials";
                            let disabled = false;

                            if (isPMField) {
                              const currentPM = data?.projectManagerInitials; // from GET API

                              // Check if this option exists in dropdown API list
                              const existsInOptions = dropdownsData.projectManagers?.some(
                                (pm: any) => pm.initials === opt.code
                              );

                              // 🔒 If currentPM not found in dropdown list → disable it
                              if (!existsInOptions && opt.code === currentPM) {
                                disabled = true;
                              }
                            }

                            return {
                              label: opt.name,
                              value: opt.code,
                              countryName: (opt as any).countryName,
                              disabled, // respected by PrimeReact
                            };
                          }) || []),
                        ]}
                        optionDisabled="disabled"
                        itemTemplate={(option) => {
                          const isAddOption = option.value === "add_pm";
                          const isPMField = field.name === "projectManagerInitials";

                          return (
                            <div
                              style={{
                                position: "absolute",
                                width: "100%",
                                display: "flex",
                                alignItems: "center",
                                paddingRight: "2rem",
                              }}
                            >
                              <span
                                style={{
                                  flex: 1,
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  color: isAddOption ? "#3B82F6" : undefined,
                                  fontWeight: isAddOption ? 500 : undefined,
                                  cursor: isAddOption ? "pointer" : undefined,
                                }}
                              >
                                {option.label}
                              </span>

                              {/*  Delete icon locked to far right */}
                              {isPMField && !isAddOption && isAdmin && (
                                <span
                                  style={{
                                    position: "absolute",
                                    right: "2rem",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    color: "#EF4444",
                                    cursor: "pointer",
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
                          ;
                        }}
                        virtualScrollerOptions={{ itemSize:56 }}
                        style={{
                          width: "100%",
                          fontSize: "0.875rem",
                          padding: "0 0.75rem",
                          height: fieldHeight,
                          backgroundColor: EditedArr.includes(field.name)
                            ? "#E0F2FE"
                            : "#FFFFFF",
                          borderColor: EditedArr.includes(field.name)
                            ? "#0EA5E9"
                            : "#D1D5DB",
                          borderWidth: "1px",
                          borderStyle: "solid",
                          borderRadius: "0.5rem",
                          outline: "none",
                          boxShadow: EditedArr.includes(field.name)
                            ? "0 0 6px rgba(14,165,233,0.4)"
                            : "none",
                          transition: "all 0.25s ease-in-out",
                        }}
                        readOnly={fieldDisabled}
                        disabled={!enableSave || field.readonly}
                      />
                    ) : (
                      <InputText
                        readOnly={field.readonly}
                        id={field.name}
                        value={fieldState.state.value}
                        onChange={(e) => {
                          fieldState.handleChange(e.target.value);
                          setDirtyFields((prev) => new Set(prev).add(field.name));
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
                        style={{
                          fontSize: "0.875rem",
                          width: "100%",
                          backgroundColor: EditedArr.includes(field.name)
                            ? "#E0F2FE"
                            : "#FFFFFF",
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
                      />
                    )}

                    {fieldState.state.meta.errors?.[0] && (
                      <p style={{ color: "#EF4444", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                        {String(fieldState.state.meta.errors[0])}
                      </p>
                    )}

                    {field.helperText && (
                      <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "0.25rem" }}>
                        {field.helperText}
                      </p>
                    )}
                  </div>
                )}
              />
            );
          })}
        </fieldset>

        {submitButtonText && (
          <div
            style={{
              gridColumn: "span 8 / span 8",
              textAlign: "right",
              marginTop: "1rem",
            }}
          ></div>
        )}
      </form>

      <AddProjectManagerDialog
        visible={showAddPMDialog}
        onClose={() => setShowAddPMDialog(false)}
        onSave={(fullName, initials) => {
          const newPM = { fullName, initials: initials };
          dropdownsData.projectManagers = [...dropdownsData.projectManagers, newPM];

          form.setFieldValue("projectManagerFullName", initials);
          setDirtyFields((prev) => new Set(prev).add("projectManagerFullName"));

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
          padding: "0",
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)",
          borderRadius: "8px",
        }}
        headerStyle={{
          padding: "1.5rem 1.5rem 1rem 1.5rem",
          fontSize: "1.1rem",
        }}
        contentStyle={{
          padding: "0 1.5rem 1.5rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
        footer={
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "1.25rem",
              marginTop: "1.5rem",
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
                cursor: "pointer",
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
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              }}
            >
              Delete
            </button>
          </div>
        }
      >
        <p style={{ fontSize: "1rem", color: "#374151" }}>
          Are you sure you want to deactivate <strong>{selectedOption?.label}</strong>?
        </p>
      </Dialog>
    </div>
  );
});
