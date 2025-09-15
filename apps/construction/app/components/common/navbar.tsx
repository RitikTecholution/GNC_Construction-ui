import React from "react";
import { CommonButton } from "@libs/ui";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useApi } from "../project-cost-estimator/edit/api";
import { estimationService } from "../../service.instances";
import { Tooltip } from 'primereact/tooltip';

const Navbar = ({
  data,
  onSave,
  dirtyData,
}: {
  data: any;
  onSave: any;
  dirtyData: any;
}) => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Format date function
  const formatDateString = (dateString: string): string => {
    if (!dateString || dateString.startsWith("0001-01-01")) {
      return ""; // or "Not available"
    }

    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };
  // Use system date if no ID is present
  const createdAt = id ? data.data.createdAt : new Date().toISOString();
  const updatedAt = id ? data.data.updatedAt : new Date().toISOString();


  const downloadPdf = async () => {
    if (!id) {
      console.error("Estimation ID is missing.");
      return;
    }
    try {
      const blob = await estimationService.downloadPdf(id);
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `estimation-${id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download PDF", err);
    }
  };

  const showErrorOnrefreshPage = () => {
    console.log("show error on page refresh");
  };

  return (
    <div className="flex items-center justify-between px-6 py-4 border-gray-500 shadow-sm bg-white">
      {/* Left Side - Title and Dates */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 border-border-gray">
          <CommonButton
            onClick={() => navigate("/recent-estimations")}
            className="hover:cursor-pointer"
            icon="pi pi-chevron-left"
          />
          {/* <CommonButton icon="pi pi-chevron-right" /> */}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            {(data && data.data && data.data.projectDetails.siteName) ||
              "New Estimation"}
          </h2>
          <p className="text-sm text-gray-500">
            <span
              data-pr-tooltip="Created At"
              data-pr-position="bottom"
              className="inline-block"
            >
              {formatDateString(createdAt)}
            </span>{" "}
            &bull;{" "}
            {data?.data?.updatedAt ? (
              <i>Updated: {formatDateString(updatedAt)}</i>
            ) : null}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <CommonButton
          onClick={showErrorOnrefreshPage}
          icon="pi pi-plus"
          ariaLabel="Add"
          className="w-10 h-10 flex items-center justify-center text-2xl leading-none border border-border-gray rounded-md cursor-pointer"
        />

        <CommonButton
          disabled={!onSave}
          onClick={downloadPdf}
          icon="pi pi-download"
          ariaLabel="Download"
          className="w-10 h-10 flex items-center justify-center text-2xl leading-none border border-border-gray rounded-md cursor-pointer"
        />

        <CommonButton
          className="flex items-center gap-2 rounded-md bg-dark-red text-white border-none hover:bg-[#c2152e] px-4 py-2 cursor-pointer"
          icon="pi pi-check"
          value="Save Changes"
          onClick={onSave}
        />

        <div className="h-6 border-l mx-2" />

        <CommonButton
          className="hover:cursor-pointer"
          onClick={() => navigate("/macroTable")}
          icon="pi pi-external-link"
        />
      </div>
      {/* Tooltip Component */}
      <Tooltip target="[data-pr-tooltip]" position="bottom" />
    </div>
  );
};

export default Navbar;
<Tooltip target="[data-pr-tooltip]" />

