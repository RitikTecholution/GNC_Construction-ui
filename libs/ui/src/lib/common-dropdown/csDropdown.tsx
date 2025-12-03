import React, { useState } from "react";
import { Dropdown, DropdownProps } from "primereact/dropdown";
import { Plus, Trash2, AlertTriangle } from "lucide-react";
import { Dialog } from "primereact/dialog";
import "./csDropdown.css";
import { InputText } from "primereact/inputtext";
import { useForm } from "@tanstack/react-form";
import { Button } from "primereact/button";

export interface FormField {
  name: string;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "number" | "password";
  required?: boolean;
}

export interface DropdownOption {
  [key: string]: any;
}

export interface ReusableDropdownProps extends Omit<DropdownProps, "options"> {
  options: DropdownOption[];
  onDelete?: (
    data: any,
    dropdownKey: string,
    handleCancelDelete: () => void,
  ) => void;
  onAddNew?: (formData: Record<string, string>, dropdownKey?: string, handleCancelAdd?: () => void) => void;
  addNewLabel?: string;
  addFormFields?: FormField[];
  showModal?: boolean;
  onModalClose?: () => void;
  label: string;
  isDeleteLoading?: boolean;
  isLoading?: boolean;
  dropdownKey?: string;
  labelKey?: string;
  valueKey?: string;
}

export type FormInputProps = {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  form: any;
  formLabelClass?: string;
  required?: boolean;
};

const FormInputField = ({
  label,
  name,
  placeholder,
  type = "text",
  form,
  required = false,
}: FormInputProps) => {
  return (
    <div>
      <label className="block text-sm text-[#344054] font-medium mb-2">
        {label}
      </label>

      <form.Field
        name={name}
        children={(field: any) => (
          <InputText
            type={type}
            value={field.state.value ?? ""}
            onChange={(e) => field.handleChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-3.5 py-2.5 rounded-md placeholder:text-base"
            required={required}
          />
        )}
      />
    </div>
  );
};

export const CSDropdown: React.FC<ReusableDropdownProps> = ({
  options,
  onDelete,
  onAddNew,
  addNewLabel = "New",
  addFormFields = [],
  showModal: externalShowModal,
  onModalClose,
  value,
  onChange,
  label,
  isDeleteLoading,
  isLoading,
  dropdownKey,
  labelKey = "label",
  valueKey = "value",
  ...dropdownProps
}) => {
  const [internalShowModal, setInternalShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteCandidate, setDeleteCandidate] = useState<DropdownOption | null>(
    null,
  );
  const showModal =
    externalShowModal !== undefined ? externalShowModal : internalShowModal;
  const setShowModal =
    externalShowModal !== undefined ? onModalClose : setInternalShowModal;
  
  const addForm = useForm({
    defaultValues: {} as any,
    onSubmit: async ({ value }) => {
      console.log("Add modal Form Values:", value);
      onAddNew?.(value, dropdownKey ?? "", resetFormAndCloseModal);
    },
  });
  // Add the "Add New" option as the first option
  const enhancedOptions = [
    {
      label: `Add ${addNewLabel}`,
      value: "__ADD_NEW__",
    },
    ...options.map((o) => {
      return {
        label: o?.[labelKey],
        value: o?.[valueKey],
      };
    }),
  ];

  const handleChange = (e: any) => {
    if (e.value === "__ADD_NEW__") {
      setShowModal?.(true);
      // Reset the dropdown value
      if (onChange) {
        const resetChangeEvent: any = {
          ...e,
          value: value,
        };
        onChange(resetChangeEvent);
      }
    } else {
      if (onChange) {
        onChange(e);
      }
    }
  };

  const handleDeleteClick = (optionValue: any, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    const optionToDelete = enhancedOptions.find(
      (opt) => opt.value === optionValue && opt.value !== "__ADD_NEW__",
    );
    if (optionToDelete) {
      setDeleteCandidate(optionToDelete);
      setShowDeleteModal(true);
    }
  };

  const handleConfirmDelete = () => {
    if (deleteCandidate && onDelete) {
      onDelete(deleteCandidate, dropdownKey ?? "", handleCancelDelete);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteCandidate(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addForm.handleSubmit(handleCancelAdd);
    // setShowModal?.(false);
  };

  const resetFormAndCloseModal = () => {
    addForm.reset();
    setShowModal?.(false);
  };

  // Custom template for dropdown items
  const itemTemplate = (option: DropdownOption) => {
    if (option.value === "__ADD_NEW__") {
      return (
        <div className="flex items-center text-blue-500 font-medium">
          <Plus size={16} className="mr-2" />
          <span>{option.label}</span>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-between w-full pointer-events-none">
        <span className="flex-1 text-left pointer-events-auto">
          {option.label}
        </span>
        {option.value !== "__ADD_NEW__" && onDelete && (
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleDeleteClick(option.value, e);
            }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="p-1 rounded hover:bg-gray-100 transition-colors ml-2 flex-shrink-0 pointer-events-auto cursor-pointer"
          >
            <Trash2 size={16} className="text-red-500" />
          </button>
        )}
      </div>
    );
  };

  // Custom selected template to show only the label without delete button
  const selectedTemplate = (option: DropdownOption) => {
    if (!option) return null;

    if (option.value === "__ADD_NEW__") {
      return (
        <div className="flex items-center text-blue-500 font-medium">
          <Plus size={16} className="mr-2" />
          <span>{option.label}</span>
        </div>
      );
    }

    return (
      <div className="flex items-center">
        <span>{option.label}</span>
      </div>
    );
  };

  const handleCancelAdd = () => {
    resetFormAndCloseModal();
  };

  return (
    <div className="cs-dropdown-container w-full">
      <Dropdown
        id={label}
        value={value}
        key={label}
        options={enhancedOptions}
        onChange={handleChange}
        itemTemplate={itemTemplate}
        valueTemplate={selectedTemplate}
        optionLabel={undefined}
        {...dropdownProps}
        className={`${dropdownProps.className} w-full`}
      />

      {/* Add New Modal */}
      {showModal && (
        <Dialog
          header={`Add New ${label}`}
          headerClassName="text-[#101828] text-lg font-semibold"
          visible={showModal}
          style={{ width: "500px" }}
          blockScroll
          draggable={false}
          onHide={resetFormAndCloseModal}
          className="[&_.p-dialog-header]:p-4 [&_.p-dialog-content]:p-0 [&_.p-dialog-footer]:p-4"
        >
          <div className="bg-white rounded-lg p-1 w-full max-w-md">
            <form onSubmit={handleFormSubmit}>
              <div className="space-y-4">
                {addFormFields.map((field) => (
                  <div key={field.name}>
                    <FormInputField
                      type={field.type || "text"}
                      placeholder={field.placeholder}
                      required={field.required}
                      label={field.label}
                      name={field.name}
                      form={addForm}
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={resetFormAndCloseModal}
                  className="px-4 py-2 bg-[#F1F5F9] border-[#F1F5F9] rounded-md border text-base text-[#475569] font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <Button
                  type="submit"
                  severity="danger"
                  disabled={isLoading}
                  label={isLoading?"Adding...":"Add"}
                  className="px-4 py-2 bg-[#E31837] text-white rounded-md border border-[#E31837]"
                />
              </div>
            </form>
          </div>
        </Dialog>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && deleteCandidate && (
        <Dialog
          header={
            <div className="flex w-fit items-center gap-3 rounded-[28px] border-[8px] border-orange-50 bg-orange-100 text-red-600 p-2">
              <AlertTriangle size={24} className="text-orange-500" />
            </div>
          }
          visible={showDeleteModal}
          blockScroll
          draggable={false}
          onHide={handleCancelDelete}
          className="[&_.p-dialog-header]:p-4 [&_.p-dialog-content]:p-0 [&_.p-dialog-footer]:p-4"
        >
          <div className="bg-white px-2 rounded-lg w-full max-w-md flex flex-col gap-4">
            <h2 className="text-lg text-[#334155] font-semibold">
              Delete {label}?
            </h2>
            <div className="mb-2">
              <p className="text-[#475569] text-base font-normal">
                Are you sure you want to delete{" "}
                <span className="text-[#0F172A] text-base font-semibold">
                  "{deleteCandidate.label}"
                </span>
                ? This action cannot be undone and will remove this status from
                your workflow.
              </p>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={handleCancelDelete}
                className="px-4 py-2 bg-[#F1F5F9] border-[#F1F5F9] rounded-md border text-base text-[#475569] font-medium cursor-pointer"
              >
                Cancel
              </button>

              <Button
                type="button"
                severity="danger"
                label="Delete"
                loading={isDeleteLoading}
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md border border-red-600 hover:bg-red-700 hover:border-red-700 transition-colors"
              />
            </div>
          </div>
        </Dialog>
      )}
    </div>
  );
};
