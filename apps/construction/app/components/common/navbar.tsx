
import React, { useEffect, useState } from "react";
import { CommonButton } from "@libs/ui";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { estimationService } from "../../service.instances";
import { Tooltip } from "primereact/tooltip";
import { BreadCrumb } from 'primereact/breadcrumb';
import { toast } from "react-hot-toast";
import { useAuthStore } from "@libs/store";
import { sendCreateNewFormMessage } from "../../utils/saveStatusMessages";
import { Dialog } from "primereact/dialog";


const Navbar = ({
  data,
  onSave,
  dirtyData,
  checkForUnsavedChanges
}: {
  data: any;
  onSave: any;
  dirtyData: any;
  checkForUnsavedChanges:any
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const numericId = parseInt(id ?? "", 10) || 0;

  const permission = useAuthStore((state) => state.rolePermissions);
  const isAdmin = useAuthStore((state) => state.isAdminRole);
  console.log("navbar admin", isAdmin, permission)

  // unsaved changes dialog popup
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
  
  //  Automatically redirect to /edit/1 if data is undefined and current ID is not 1
  useEffect(() => {
    const isEditRoute = !isNaN(Number(id)); // if id is a number, it's an /edit/:id route
    if (isEditRoute && data === undefined && id !== "1") {
      navigate("/edit/1", { replace: true });
    }
  }, [data, id, navigate]);
  

  const formatDateString = (dateString: string): string => {
    if (!dateString || dateString.startsWith("0001-01-01")) {
      return "";
    }

    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

   // Use system date if no ID is present
   const createdAt = id && data?.data?.createdAt
   ? data.data.createdAt
   : new Date().toISOString();
 
 const updatedAt = id && data?.data?.updatedAt
   ? data.data.updatedAt
   : new Date().toISOString();

  const downloadPdf = async () => {
    if (!id) return;

    try {
      const blob = await estimationService.downloadPdf(id);
  
      // Check if browser supports File System Access API
      if ('showSaveFilePicker' in window) {
        const options = {
          suggestedName: `estimation-${id}.pdf`,
          types: [
            {
              description: 'PDF Files',
              accept: { 'application/pdf': ['.pdf'] },
            },
          ],
        };
  
        const handle = await (window as any).showSaveFilePicker(options);
        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
  
        toast.success("Estimation downloaded successfully!");
      } else {
        // Fallback for browsers without File System Access API
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `estimation-${id}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        toast.success("Estimation downloaded successfully!");
      }
    } catch (err) {
      toast.error("Error while downloading estimation");
      console.error("Failed to download PDF", err);
    }
  };
  

  const createNewForm = () => {
    console.log("show error on page refresh");
    
    // Send status message to host app when creating new form
    sendCreateNewFormMessage("Project Cost Estimation Form");
    
    // window.location.href = "/create"
    navigate("/create");
  }; 

  const params = new URLSearchParams(window.location.search);
  const search = params.get("search") || "";
  const searchField = params.get("searchField") || "";
  const page = parseInt(params.get("page") || "0", 10);

  const goToNext = () => {
    if (!id) return;
  
    if (checkForUnsavedChanges()) {
      setPendingNavigation(`/edit/${parseInt(id, 10) + 1}?search=${search}&searchField=${searchField}&page=${page}`);
      setShowUnsavedDialog(true);
      return;
    }
  
    const numericId = parseInt(id, 10);
  
    if (data == undefined) {
      console.warn("No data available for next item");
      return;
    }
  
    navigate(`/edit/${numericId + 1}?search=${search}&searchField=${searchField}&page=${page}`);
  };
  
  const goToPrevious = () => {
    if (!id) return;
  
    if (checkForUnsavedChanges()) {
      setPendingNavigation(`/edit/${parseInt(id, 10) - 1}?search=${search}&searchField=${searchField}&page=${page}`);
      setShowUnsavedDialog(true);
      return;
    }
  
    const numericId = parseInt(id, 10);
  
    if (numericId > 1) {
      navigate(`/edit/${numericId - 1}?search=${search}&searchField=${searchField}&page=${page}`);
    }
  };
  

  return (
    <div className="flex items-center justify-between px-6 py-4 border-gray-500 shadow-sm bg-white">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 border-border-gray">
          <CommonButton
            icon="pi pi-chevron-left"
            onClick={goToPrevious}
            disabled={numericId <= 1}
          />
          <CommonButton icon="pi pi-chevron-right" onClick={goToNext} disabled={!id}/>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            {data?.data?.projectDetails?.siteName || "New Estimation"}
          </h2>
          <p className="text-sm text-gray-500">
            <span>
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
          onClick={createNewForm}
          icon="pi pi-plus"
          className="w-10 h-10 flex items-center justify-center text-2xl leading-none border border-border-gray rounded-md cursor-pointer"
          tooltip="Create New Estimation"
          style={{
            opacity: permission.create ? 1 : 0.6,
            pointerEvents: permission.create ? "auto" : "none",
          }}
          disabled={!permission.create}
        />

        <CommonButton
          onClick={downloadPdf}
          icon="pi pi-download"
          disabled={!id}
          tooltip="Export PDF"
          className={`w-10 h-10 flex items-center justify-center text-2xl leading-none border border-border-gray rounded-md ${
            id ? "cursor-pointer" : "cursor-not-allowed opacity-50"
          }`}
        />

        <CommonButton
          className="flex items-center gap-2 rounded-md bg-red-500 text-white border-none hover:bg-[#c2152e] px-4 py-2 cursor-pointer"
          icon="pi pi-check"
          value="Save Changes"
          onClick={onSave}
          disabled={!permission.create || !permission.update}
          style={{
            opacity:( permission.create || permission.update) ? 1 : 0.6,
            pointerEvents: ( permission.create || permission.update) ? "auto" : "none",
          }}
        />

        <div className="h-6 border-l mx-2" />

        <CommonButton
          tooltip="Macro Table"
          className="hover:cursor-pointer"
          onClick={() => navigate("/macroTable")}
          icon="pi pi-external-link"
          disabled={
            !(
              isAdmin &&
              permission.read &&
              permission.create &&
              permission.update 
            )}          
            style={{
            opacity: !(
              isAdmin &&
              permission.read &&
              permission.create &&
              permission.update
            ) ? 0.6 : 1,
            pointerEvents: !(
              isAdmin &&
              permission.read &&
              permission.create &&
              permission.update
            ) ? "none" : "auto",
          }}
        />
      </div>
      {/* Tooltip Component */}
      <Tooltip target="[data-pr-tooltip]" position="bottom" />

      {/* unsaved changes dialog popup  */}
      <Dialog
        header="Unsaved Changes"
        visible={showUnsavedDialog}
        style={{ width: "30vw" }}
        onHide={() => setShowUnsavedDialog(false)}
        footer={
          <div className="flex justify-end gap-2">
            <button
              className="p-button p-component p-button-text"
              onClick={() => setShowUnsavedDialog(false)}
            >
              Cancel
            </button>
            <button
              className="p-button p-component p-button-danger"
              onClick={() => {
                setShowUnsavedDialog(false);
                if (pendingNavigation) {
                  navigate(pendingNavigation);
                  setPendingNavigation(null);
                }
              }}
            >
              Discard Changes & Proceed
            </button>
          </div>
        }
      >
        <p>
          There are unsaved changes. Are you sure you want to leave this page?
        </p>
      </Dialog>
    </div>
  );
};

export default Navbar;


