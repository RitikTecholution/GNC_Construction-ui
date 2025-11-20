import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import { Check, SquarePen } from "lucide-react";
import { FieldContactViewMode } from "./field-contact-view-mode";
import type { FieldContactData } from "./field-contact-modal.utils";
import { FieldContactEditForm } from "./field-contact-edit-form";

interface FieldContactModalProps {
  visible: boolean;
  onHide: () => void;
  initialData?: FieldContactData;
  onSave: (data: FieldContactData) => void;
}

export function FieldContactModal({
  visible,
  onHide,
  initialData,
  onSave,
}: FieldContactModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentData, setCurrentData] = useState<FieldContactData>(
    initialData || {
      name: "Benjamin Gallagher",
      type: "RD",
      address: "",
      city: "Hamburg",
      county: "Erie",
      state: "New York",
      zipCode: "14075",
      homeTelephone: "(412) 398 4421",
      mobileTelephone: "(161) 774 4359",
      officeTelephone: null,
      fax: "",
      email: "benjamin-gallagher@gnc-retail.com",
    },
  );

  const handleSave = (data: FieldContactData) => {
    setCurrentData(data);
    onSave(data);
    setIsEditing(false);
  };

  const header = (
    <div className="p-2">
      <h2 className="text-lg font-semibold text-gray-900">RD or DM</h2>
      <p className="text-sm font-normal text-[#475467]">
        Regional Directors or District Managers{" "}
      </p>
    </div>
  );

  const footer = isEditing ? null : (
    <div className="flex justify-start px-2">
      <button
        type="button"
        onClick={() => setIsEditing(true)}
        className="flex items-center gap-2 px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-md cursor-pointer"
      >
        <SquarePen size={20} /> Edit details
      </button>
    </div>
  );

  return (
    <Dialog
      header={header}
      visible={visible}
      style={{ width: "50vw" }}
      onHide={() => {
        setIsEditing(false);
        onHide();
      }}
      footer={footer}
      blockScroll
      draggable={false}
      className="[&_.p-dialog-content]:p-0"
    >
      {isEditing ? (
        <FieldContactEditForm defaultValues={currentData} onSave={handleSave} />
      ) : (
        <FieldContactViewMode data={currentData} />
      )}
    </Dialog>
  );
}
