import React, { useEffect, useState } from "react";
import { Dialog } from "primereact/dialog";
import { SquarePen } from "lucide-react";
import { FieldContactViewMode } from "./field-contact-view-mode";
import { FieldContactEditForm } from "./field-contact-edit-form";
import { useGetRD } from "../../../services/construction-schedular-form";
import { FieldContactViewModeSkeleton } from "./field-contact-modal-skeleton";
import toast from "react-hot-toast";
import { getAxiosErrorMessage } from "@libs/utils";

interface FieldContactModalProps {
  visible: boolean;
  onHide: () => void;
}

const formatApiTitle = (title: string): string => {
  if (!title) return "";

  const t = title.toLowerCase();

  if (t === "dm" || t.includes("district")) return "District Managers";
  if (t === "rm" || t.includes("regional")) return "Regional Directors";

  return "";
};

const mapApiTitleToRadio = (title: string): string => {
  if (!title) return "";

  const t = title.toLowerCase();

  if (t === "dm" || t.includes("district")) return "DM";
  if (t === "rm" || t.includes("regional")) return "RD";

  return "";
};

export function FieldContactModal({ visible, onHide }: FieldContactModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const estimationNumber =
    Number(
      new URLSearchParams(window.location.search).get("estimationNumber"),
    ) || 66;

  const {
    data: leaderData,
    isLoading,
    isError,
    error,
  } = useGetRD(estimationNumber, visible);

  useEffect(() => {
    if (!isError) return;
    toast.error(getAxiosErrorMessage(error));
  }, [isError, error]);

  const renderContent = () => {
    if (isLoading) {
      return <FieldContactViewModeSkeleton />;
    }

    return (
      <>
        {isEditing ? (
          <FieldContactEditForm
            defaultValues={{
              ...leaderData,
              title: mapApiTitleToRadio(leaderData?.title || ""),
            }}
            onHide={onHide}
          />
        ) : (
          <FieldContactViewMode
            data={{
              ...leaderData,
              title: formatApiTitle(leaderData?.title || ""),
            }}
          />
        )}
      </>
    );
  };

  const header = (
    <div className="p-2">
      <h2 className="text-lg font-semibold text-gray-900">RD or DM</h2>
      <p className="text-sm font-normal text-[#475467]">
        Regional Directors or District Managers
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
      {renderContent()}
    </Dialog>
  );
}
