import React from "react";
import { CommonButton } from "@libs/ui";

const Navbar = ({ submitButtonText, form, data, onSave }: { submitButtonText: string; form: any ; data: any; onSave:any}) => {

  console.log("form", form)
  // format date function
  const formatDateString =(dateString: string): string =>{
    if (!dateString || dateString.startsWith("0001-01-01")) {
      return ""; // or "Not available"
    }
  
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  const downloadPdf =()=>{
    console.log("pdf")
  }
  const showErrorOnrefreshPage = () =>{
    console.log("show error on page refresh")
  }

  console.log("navBar", data.createdAt)
  return (
    <div className="flex items-center justify-between px-6 py-4 border-gray-500 shadow-sm bg-white">
      {/* Left Side - Title and Dates */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 border-border-gray">
          <CommonButton icon="pi pi-chevron-left"  />
          <CommonButton icon="pi pi-chevron-right"  />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            New Estimation
          </h2>
          <p className="text-sm text-gray-500">
          {formatDateString(data.createdAt)} &bull; <i>Updated: {formatDateString(data.createdAt)}</i>
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {/* Icon Buttons */}
        {/* commenting this search icon after discussing with UX team, alternatively we will navigate back to table for searching  */}
        {/* <CommonButton
          icon="pi pi-search"
          className="border border-gray-300 rounded-md p-2 w-10 h-10 flex items-center text-center justify-center"
          /> */}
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
          value={submitButtonText}
          onClick={onSave}
        />

        <div className="h-6 border-l mx-2" />

        <CommonButton icon="pi pi-external-link" />
      </div>
    </div>
  );
};

export default Navbar;
