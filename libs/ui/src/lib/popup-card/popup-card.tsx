// AddProjectManagerDialog.tsx
import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import CommonButton from "../common-ui/CommonButon";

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

  const handleSave = () => {
    if (!pmFullName.trim()) return alert("Full Name is required");
    if (!pmAbbreviation.trim()) return alert("Abbreviation is required");

    onSave(pmFullName.trim(), pmAbbreviation.trim());
    setPmFullName("");
    setPmAbbreviation("");
    onClose();
  };

  const handleCancel = () => {
    setPmFullName("");
    setPmAbbreviation("");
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
            onChange={(e) => setPmFullName(e.target.value)}
            placeholder="Enter full name"
            autoFocus
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="pmAbbreviation"
            className="block text-sm font-medium text-gray-700"
          >
            Abbreviation
          </label>
          <InputText
            id="pmAbbreviation"
            value={pmAbbreviation}
            onChange={(e) => setPmAbbreviation(e.target.value)}
            placeholder="Enter abbreviation"
          />
        </div>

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
