import React, { useEffect, useState } from "react";
import { useForm } from "@tanstack/react-form";
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";
import { CommonButton, CSDropdown } from "@libs/ui";
import { Calendar } from "primereact/calendar";
import { useDeleteParalegal, useDeleteRepresentative, useDeleteLeaseStatus, useDeleteDistribution, useDeleteSpaceCondition, useDeleteProjectManager, useDeleteStorePlanner, useDeleteStoreFormat, useDeleteCategory, useDeleteProjectStatus, useGetProjectOptions, addNewDropdownOptionForParalegal, addNewDropdownOptionForRepresentative, addNewDropdownOptionForLeaseStatus, addNewDropdownOptionForDistribution, addNewDropdownOptionForSpaceCondition, addNewDropdownOptionForProjectManager, addNewDropdownOptionForStorePlanner, addNewDropdownOptionForStoreFormat, addNewDropdownOptionForCategory, addNewDropdownOptionForProjectStatus } from "../../../services";
import toast from "react-hot-toast";
import { getAxiosErrorMessage } from "@libs/utils";
import {
  constructionInfoFields,
  leftSideDropdownFields,
} from "./construction-details.utils";
interface SiteConstructionDetailsProps {
  data?: any; // API response data
}
export default function SiteConstructionDetails(props: SiteConstructionDetailsProps) {
  const [salesSF, setSalesSF] = useState<Date | null>(null);
  const [isPromisePending, setIsPromisePending] = useState<boolean>(false);
  const [currentConstructioinSite, setCurrentConstructionSite] = useState<any>(1);
  const form = useForm({
    defaultValues: {
      
    } as any,
    onSubmit: async ({ value }) => console.log("Form Values:", value),
  });

  const {
    data: dropdownOptions,
    isLoading,
    error,
    isError,
    refetch
  } = useGetProjectOptions(true);

  const { mutate: deleteParalegal, isPending: isDeleteParalegalPending } =
    useDeleteParalegal();
  const { mutate: deleteRepresentative, isPending: isDeleteRepresentativePending } =
    useDeleteRepresentative();
  const { mutate: deleteLeaseStatus, isPending: isDeleteLeaseStatusPending } =
    useDeleteLeaseStatus();
  const { mutate: deleteDistribution, isPending: isDeleteDistributionPending } =
    useDeleteDistribution();
  const { mutate: deleteSpaceCondition, isPending: isDeleteSpaceConditionPending } =
    useDeleteSpaceCondition();
  const { mutate: deleteProjectManager, isPending: isDeleteProjectManagerPending } =
    useDeleteProjectManager();
  const { mutate: deleteStorePlanner, isPending: isDeleteStorePlannerPending } =
    useDeleteStorePlanner();
  const { mutate: deleteStoreFormat, isPending: isDeleteStoreFormatPending } =
    useDeleteStoreFormat();
  const { mutate: deleteCategory, isPending: isDeleteCategoryPending } =
    useDeleteCategory();
  const { mutate: deleteProjectStatus, isPending: isDeleteProjectStatusPending } =
    useDeleteProjectStatus();

  useEffect(() => {
    if (isError) {
      toast.error(getAxiosErrorMessage(error));
    }
  }, [isError, error]);

  const handleAdd = (
    formData: Record<string, string>,
    dropdownKey?: string,
    handleCancelAdd?: () => void,
  ) => {
    console.log("Adding data:", dropdownKey);

    switch (dropdownKey) {
      case "paralegals":
        // Call add paralegal service here
        setIsPromisePending(true);
        addNewDropdownOptionForParalegal(formData.paralegal).then(() => {
          toast.success("Paralegal added successfully");
          refetch();
          handleCancelAdd && handleCancelAdd();
        }).catch((error) => {
          toast.error(getAxiosErrorMessage(error));
        }).
        finally(() => {
          setIsPromisePending(false);
        }); 
        break;
      case "representatives":
        // Call add representative service here
        setIsPromisePending(true);
        addNewDropdownOptionForRepresentative(formData.representative).then(() => {
          toast.success("Representative added successfully");
          refetch();
          handleCancelAdd && handleCancelAdd();
        }).catch((error) => {
          toast.error(getAxiosErrorMessage(error));
        }).
        finally(() => {
          setIsPromisePending(false);
        }); 
        break;
      case "leaseStatuses":
        // Call add lease status service here
        setIsPromisePending(true);
        addNewDropdownOptionForLeaseStatus(formData.leaseStatus).then(() => {
          toast.success("Lease Status added successfully");
          refetch();
          handleCancelAdd && handleCancelAdd();
        }).catch((error) => {
          toast.error(getAxiosErrorMessage(error));
        }).
        finally(() => {
          setIsPromisePending(false);
        }); 
        break;
      case "distributions":
        setIsPromisePending(true);
        addNewDropdownOptionForDistribution(formData.distributon).then(() => {
          toast.success("Distribution added successfully");
          refetch();
          handleCancelAdd && handleCancelAdd();
        }).catch((error) => {
          toast.error(getAxiosErrorMessage(error));
        }).
        finally(() => {
          setIsPromisePending(false);
        }); 
        break;
      case "spaceConditions":
        setIsPromisePending(true);
        addNewDropdownOptionForSpaceCondition(formData.spaceCondition).then(() => {
          toast.success("Space Condition added successfully");
          refetch();
          handleCancelAdd && handleCancelAdd();
        }).catch((error) => {
          toast.error(getAxiosErrorMessage(error));
        }).
        finally(() => {
          setIsPromisePending(false);
        }); 
        break;
      case "projectManagers":
        setIsPromisePending(true);
        addNewDropdownOptionForProjectManager(formData.projectManager).then(() => {
          toast.success("Project Manager added successfully");
          refetch();
          handleCancelAdd && handleCancelAdd();
        }).catch((error) => {
          toast.error(getAxiosErrorMessage(error));
        }).
        finally(() => {
          setIsPromisePending(false);
        }); 
        break;
      case "storePlanners":
        setIsPromisePending(true);
        addNewDropdownOptionForStorePlanner(formData.storePlanner).then(() => {
          toast.success("Store Planner added successfully");
          refetch();
          handleCancelAdd && handleCancelAdd();
        }).catch((error) => {
          toast.error(getAxiosErrorMessage(error));
        }).
        finally(() => {
          setIsPromisePending(false);
        }); 
        break;
      case "storeFormats":
        setIsPromisePending(true);
        addNewDropdownOptionForStoreFormat(formData.storeFormats).then(() => {
          toast.success("Store Format added successfully");
          refetch();
          handleCancelAdd && handleCancelAdd();
        }).catch((error) => {
          toast.error(getAxiosErrorMessage(error));
        }).
        finally(() => {
          setIsPromisePending(false);
        });
        break;
      case "projectStatuses":
        setIsPromisePending(true);
        addNewDropdownOptionForProjectStatus(formData.projectStatuses).then(() => {
          toast.success("Project Status added successfully");
          refetch();
          handleCancelAdd && handleCancelAdd();
        }).catch((error) => {
          toast.error(getAxiosErrorMessage(error));
        }).
        finally(() => {
          setIsPromisePending(false);
        });
        break;
      case "categories":
        setIsPromisePending(true);
        addNewDropdownOptionForCategory(formData.categories).then(() => {
          toast.success("Category added successfully");
          refetch();
          handleCancelAdd && handleCancelAdd();
        }).catch((error) => {
          toast.error(getAxiosErrorMessage(error));
        }).
        finally(() => {
          setIsPromisePending(false);
        });
        break;
    }
  };

  const onDeleteError = (error: any) => {
    toast.error(getAxiosErrorMessage(error));
  };

  const onDeleteSuccess = (key: string, modalCloseHandler: () => void) => {
    toast.success(`${key} deleted successfully`);
    modalCloseHandler();
    refetch();
  };

  function createDeleteHandler(deleteFn: any, entityName: string) {
    return (value: string, cancel: () => void) => {
      deleteFn(value, {
        onSuccess: () => onDeleteSuccess(entityName, cancel),
        onError: onDeleteError,
      });
    };
  }

  const deleteHandlers: Record<
    string,
    (value: string, cancel: () => void) => void
  > = {
    paralegals: createDeleteHandler(deleteParalegal, "paralegal"),
    representatives: createDeleteHandler(deleteRepresentative, "representative"),
    leaseStatuses: createDeleteHandler(deleteLeaseStatus, "lease status"),
    distributions: createDeleteHandler(deleteDistribution, "distribution"),
    spaceConditions: createDeleteHandler(deleteSpaceCondition, "space condition"),
    projectManagers: createDeleteHandler(deleteProjectManager, "project manager"),
    storePlanners: createDeleteHandler(deleteStorePlanner, "store planner"),
    storeFormats: createDeleteHandler(deleteStoreFormat, "store format"),
    categories: createDeleteHandler(deleteCategory, "category"),
    projectStatuses: createDeleteHandler(deleteProjectStatus, "project status"),
    // TODO: ADD for other dropdowns , refer the dropdown keys present in the obj constructionInfoFields/leftSideDropdownFields
  };

  const handleDelete = (
    data: { label: string; value: string },
    dropdownKey: string,
    handleCancelDelete: () => void,
  ) => {
    console.warn("Deleting data with value:", data, dropdownKey);

    const handler = deleteHandlers[dropdownKey];

    if (handler) {
      handler(data.value, handleCancelDelete);
    } else {
      console.error("No delete handler found for:", dropdownKey);
    }
  };

  const getAddModalFormFields = (name: string) => [
    {
      name: name ?? "",
      label: "Name",
      placeholder: "Enter name",
    },
  ];

  const deletePending = [
    isDeleteParalegalPending || false,
    isDeleteRepresentativePending || false,
    isDeleteLeaseStatusPending || false,
    isDeleteDistributionPending || false,
    isDeleteSpaceConditionPending || false,
    isDeleteProjectManagerPending || false,
    isDeleteStorePlannerPending || false,
    isDeleteStoreFormatPending || false,
    isDeleteCategoryPending || false,
    isDeleteProjectStatusPending || false,
  ];

  const isDeletePending = deletePending.some(Boolean);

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
              <span className="text-4xl font-semibold">{currentConstructioinSite}</span>
              <span className="text-2xl font-semibold h-6">/</span>
              <span className="text-xl font-semibold mt-4">{props.data.count}</span>
            </div>

            <InputText
              className="w-full flex items-center justify-center text-center rounded-md font-semibold text-4xl"
              defaultValue="4337-1"
            />

            {leftSideDropdownFields.map((field) => (
              <form.Field
                key={field.name}
                name={field.name}
                children={(fld) => (
                  <CSDropdown
                    label={field.label}
                    className="h-8 text-sm"
                    value={fld.state.value ?? ""}
                    options={dropdownOptions?.[field.key] || []}
                    onChange={(e) => fld.handleChange(e.value)}
                    onDelete={handleDelete}
                    onAddNew={handleAdd}
                    loading={isLoading}
                    isLoading={isPromisePending || isLoading}
                    addFormFields={getAddModalFormFields(field.key) ?? []}
                    isDeleteLoading={isDeletePending}
                    dropdownKey={field?.key ?? ""}
                    labelKey="name"
                    valueKey="code"
                  />
                )}
              />
            ))}

            <div className="flex justify-between gap-2 mt-4">
              {["pi pi-chevron-left", "pi pi-chevron-right", "pi pi-plus"].map(
                (icon) => (
                  <CommonButton
                    key={icon}
                    icon={icon}
                    className="w-11 h-10 bg-white rounded flex items-center justify-center text-lg"
                    onClick={() => console.log(`${icon} clicked`)}
                  />
                ),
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
                      <CSDropdown
                        label={field.label ?? ""}
                        className="h-8 text-sm"
                        value={fld.state.value ?? ""}
                        options={
                          dropdownOptions?.[field?.dropdownKey as string] || []
                        }
                        onChange={(e) => fld.handleChange(e.value)}
                        onDelete={handleDelete}
                        isLoading={isPromisePending || isLoading}
                        onAddNew={handleAdd}
                        loading={isLoading}
                        addFormFields={
                          getAddModalFormFields(field.name ?? "") ?? []
                        }
                        dropdownKey={field?.dropdownKey ?? ""}
                        isDeleteLoading={isDeletePending}
                        labelKey="name"
                        valueKey="code"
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
                        placeholder=""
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
        <div className="-mt-2 bg-[#dce9f9] rounded-md grid grid-cols-4 ">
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
                  placeholder=""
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
                  placeholder=""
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
                  placeholder=""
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
                  placeholder=""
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
