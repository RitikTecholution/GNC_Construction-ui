// AddProjectManagerDialog.tsx
import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import CommonButton from "../common-ui/CommonButon";
import { useAuthStore } from '@libs/store';
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";
import { EstimationService } from "@libs/services";
import { toast } from "react-hot-toast";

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
        //  Added cache control headers (new lines)
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      'Pragma': 'no-cache',
      'Expires': '0',
        ...headers,
      },
    });
  };

  const queryClient = useQueryClient();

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
      "POST",
      `${apiBaseUrl}/estimations/project-manager/add`,
      {
        fullName: pmFullName.trim(),
        initials: pmAbbreviation.trim(),
      }
    );

    const newPM = {
      fullName: response.data?.fullName ?? pmFullName.trim(),
      initials: response.data?.initials ?? pmAbbreviation.trim(),
    };

    onSave(newPM.fullName, newPM.initials);
    await EstimationService.refreshDropdowns();
    // await queryClient.refetchQueries({ queryKey: ["dropdowns"] });
    setPmFullName("");
    setPmAbbreviation("");
    setErrors({});
    onClose();
    toast.success(`Project Manager "${newPM.fullName}" has been added.`);
    // await queryClient.refetchQueries({ queryKey: ["dropdowns"] });

  } catch (error: any) {
    if (error?.response?.status === 401) {
      // Handle unauthorized: attempt to refresh accessToken
      try {
        const BASE_URL = process.env.VITE_APPSEC_URL || "";
        const res = await fetch(`${BASE_URL}/api/user/me`, {
          method: "GET",
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          if (data.accessToken) {
            // Update Zustand store and sessionStorage
            const { setAccessToken } = require("@libs/store").useAuthStore.getState();
            setAccessToken(data.accessToken);
            sessionStorage.setItem("pce_token", data.accessToken);

            // Retry the original request once after token refresh
            try {
              const retryResponse = await callApi(
                "POST",
                `${apiBaseUrl}/estimations/project-manager/add`,
                {
                  fullName: pmFullName.trim(),
                  initials: pmAbbreviation.trim(),
                }
              );

              const newPM = {
                fullName: retryResponse.data?.fullName ?? pmFullName.trim(),
                initials: retryResponse.data?.initials ?? pmAbbreviation.trim(),
              };

              onSave(newPM.fullName, newPM.initials);
              await EstimationService.refreshDropdowns();
              console.log("refresh dropdown api got called");
              
              // await queryClient.refetchQueries({ queryKey: ["dropdowns"] });
              setPmFullName("");
              setPmAbbreviation("");
              setErrors({});
              onClose();
              toast.success(`Project Manager "${newPM.fullName}" has been added.`);
              // await queryClient.refetchQueries({ queryKey: ["dropdowns"] });
              return; // exit after successful retry
            } catch (retryError: any) {
              console.error("Retry failed after refreshing token:", retryError);
              const message =
                retryError?.response?.data?.error?.message ||
                "Failed to add project manager after token refresh.";
              setErrors({ api: message });
              return;
            }
          }
        }
      } catch (err) {
        console.error("Failed to refresh accessToken via /me", err);
      }
    }

    console.error(error);
    const message =
      error?.response?.data?.error?.message ||
      "Failed to add project manager. Please try again.";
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
      style={{
        width: "32rem",
        zIndex: 1100,
        position: "relative"
      }}
      modal
      dismissableMask={true}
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
              if (errors.pmFullName) setErrors((prev) => ({ ...prev, pmFullName: "" }));
            }}
            placeholder="Enter full name"
            autoFocus
            style={{ padding: "0.5rem", fontSize: "1rem", border: "1px solid #ddd" }}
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
              const alphanumericOnly = newValue.replace(/[^a-zA-Z0-9]/g, "");

              if (alphanumericOnly.length <= 5) {
                setPmAbbreviation(alphanumericOnly);
                if (errors.pmAbbreviation) {
                  setErrors((prev) => ({ ...prev, pmAbbreviation: "" }));
                }
              }
            }}
            placeholder="Enter abbreviation"
            style={{ padding: "0.5rem", fontSize: "1rem", border: "1px solid #ddd" }}
          />
          {errors.pmAbbreviation && (
            <small className="text-red-500">{errors.pmAbbreviation}</small>
          )}
        </div>

        {errors.api && <div className="text-red-500 mt-2">{errors.api}</div>}

        <div
          className="flex justify-end gap-3 mt-6"
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "1.25rem",
            marginTop: "1.5rem",
          }}
        >
          <CommonButton
            className="flex items-center gap-2 rounded-md bg-[#F1F5F9] text-black border-none hover:bg-[#F1F5F9] px-4 py-2"
            value="Cancel"
            onClick={handleCancel}
            style={{
              padding: "8px 16px",
              fontSize: "0.875rem",
              backgroundColor: "#F1F5F9",
              color: "black",
              border: "none",
              cursor: "pointer",
            }}
          />
          <CommonButton
            className="flex items-center gap-2 rounded-md bg-dark-red text-white border-none hover:bg-[#c2152e] px-4 py-2"
            value="Add Project Manager"
            onClick={handleSave}
            style={{
              padding: "8px 16px",
              fontSize: "0.875rem",
              backgroundColor: "#c2152e",
              color: "white",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)", // Add a shadow for better visibility
            }}
          />
        </div>
      </div>
    </Dialog>
  );
}
