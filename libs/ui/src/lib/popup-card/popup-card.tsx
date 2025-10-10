// AddProjectManagerDialog.tsx
import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import CommonButton from "../common-ui/CommonButon";
import { useAuthStore } from '@libs/store';
import axios from "axios";

interface AddProjectManagerDialogProps {
  visible: boolean;
  onClose: () => void;
  onSave: (fullName: string, abbreviation: string) => void;
}

export default function AddProjectManagerDialog({
  visible,
  onClose,
  onSave,
}: AddProjectManagerDialogProps) {
  const [pmFullName, setPmFullName] = useState("");
  const [pmAbbreviation, setPmAbbreviation] = useState("");
  const [errors, setErrors] = useState<{ pmFullName?: string; pmAbbreviation?: string; api?: string }>({});
  const apiBaseUrl = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";

  const callApi = async (
    method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
    url: string,
    data?: object | null,
    params?: object,
    headers?: object
  ) => {
    const { user } = useAuthStore.getState();
  
    const token = user?.accessToken || sessionStorage.getItem('csrf');
  
    return axios({
      method,
      url,
      data: data ?? null,
      params,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
    });
  };

  const handleSave = async () => {
    const newErrors: typeof errors = {};
  
    if (!pmFullName.trim()) newErrors.pmFullName = "Full Name is required";
    if (!pmAbbreviation.trim()) newErrors.pmAbbreviation = "Abbreviation is required";
  
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await callApi(
        'POST',
        `${apiBaseUrl}/estimations/project-manager/add`,
        {
          fullName: pmFullName.trim(),
          initials: pmAbbreviation.trim(),
        }
      );
  
      const newPM = response.data;
      onSave(newPM.fullName, newPM.abbreviation);

      setPmFullName("");
      setPmAbbreviation("");
      setErrors({});
      onClose();
    } catch (error: any) {
      console.error(error);
      const message =
        error?.response?.data?.message || "Failed to add project manager. Please try again.";
      setErrors({ api: message });
    }
  };
  const handleCancel = () => {
    setPmFullName("");
    setPmAbbreviation("");
    setErrors({});
    onClose();
  };

  return (
    <Dialog
      header="Add Project Manager"
      visible={visible}
      draggable={false}
      onHide={handleCancel}
      style={{ width: "32rem" }}
      modal
      dismissableMask={false}
      headerStyle={{ padding: "1.5rem 1.5rem 1rem 1.5rem" }}
      contentStyle={{ padding: "0 1.5rem 1.5rem 1.5rem" }}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="pmFullName"
            className="block text-sm font-medium text-gray-700"
          >
            Full Name
          </label>
          <InputText
            id="pmFullName"
            value={pmFullName}
            onChange={(e) => {
              setPmFullName(e.target.value);
              if (errors.pmFullName)
                setErrors((prev) => ({ ...prev, pmFullName: "" }));
            }}
            placeholder="Enter full name"
            autoFocus
          />
          {errors.pmFullName && (
            <small className="text-red-500">{errors.pmFullName}</small>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="pmAbbreviation"
            className="block text-sm font-medium text-gray-700"
          >
            Abbreviation &nbsp;
            <small className="text-xs text-gray-500">(Only 5 characters are allowed)</small>
          </label>
          <InputText
            id="pmAbbreviation"
            value={pmAbbreviation}
            onChange={(e) => {
              const newValue = e.target.value.toUpperCase();

              // Allow only alphanumeric and limit to 5 characters
              const alphanumericOnly = newValue.replace(/[^a-zA-Z0-9]/g, "");

              if (alphanumericOnly.length <= 5) {
                setPmAbbreviation(alphanumericOnly);
                if (errors.pmAbbreviation) {
                  setErrors((prev) => ({ ...prev, pmAbbreviation: "" }));
                }
              }
            }}
            placeholder="Enter abbreviation"
          />
          {errors.pmAbbreviation && (
            <small className="text-red-500">{errors.pmAbbreviation}</small>
          )}
        </div>

        {errors.api && <div className="text-red-500 mt-2">{errors.api}</div>}

        <div className="flex justify-end gap-3 mt-6">
          <CommonButton
            className="flex items-center gap-2 rounded-md bg-[#F1F5F9] text-black border-none hover:bg-[#F1F5F9] px-4 py-2"
            value="Cancel"
            onClick={handleCancel}
          />
          <CommonButton
            className="flex items-center gap-2 rounded-md bg-dark-red text-white border-none hover:bg-[#c2152e] px-4 py-2"
            value="Add Project Manager"
            onClick={handleSave}
          />
        </div>
      </div>
    </Dialog>
  );
}
