import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Checkbox } from "primereact/checkbox";
import { Calendar } from "primereact/calendar";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import { MatrixPrimeTable } from "../matrix-table";
import { useState } from "react";
import { CommonButton } from "@libs/ui";

// Column definitions for the Bids tab
const bidColumns: any = [
  { field: "no", header: "No.", type: "blank" },
  { field: "bidder", header: "Bidders", type: "dropdown" },
  { field: "declined", header: "Declined", type: "checkbox" },
  { field: "firstBid", header: "First Bid", type: "text" },
  { field: "secondBid", header: "Second Bid", type: "text" },
];

// Static configuration for additional bid tracking fields
const bidMetaFields: any = {
  firstBidOut: { label: "1st Bid Out", type: "date" },
  firstBidDue: { label: "1st Bid Due", type: "date" },
  secondBidOut: { label: "2nd Bid Out", type: "date" },
  secondBidDue: { label: "2nd Bid Due", type: "date" },
  biddingClosed: { label: "Bidding Closed", type: "checkbox" },
};

// Example data (10 rows of bidders)
const bidData: any = [
  { bidder: "", declined: false, firstBid: "", secondBid: "" },
  { bidder: "", declined: false, firstBid: "", secondBid: "" },
  { bidder: "", declined: false, firstBid: "", secondBid: "" },
  { bidder: "", declined: false, firstBid: "", secondBid: "" },
  { bidder: "", declined: false, firstBid: "", secondBid: "" },
  { bidder: "", declined: false, firstBid: "", secondBid: "" },
  { bidder: "", declined: false, firstBid: "", secondBid: "" },
  { bidder: "", declined: false, firstBid: "", secondBid: "" },
  { bidder: "", declined: false, firstBid: "", secondBid: "" },
  { bidder: "", declined: false, firstBid: "", secondBid: "" },
];

// Second Bid Table
const SecondBidColumns: any = [
  { field: "1stBids", header: "1st Bids", type: "date" },
];

const secondBidLeftColumnsDefs: any = {
  Out: { label: "1st Bid Out", type: "date" },
  Due: { label: "1st Bid Out", type: "date" },
};

const secondBidData: any = {
  out: { ordered: "10/12/2025", installed: "10/18/2025" },
  due: { ordered: "10/12/2025", installed: "10/18/2025" },
};

// Third Bid Table
const ThirdBidColumns: any = [
  { field: "2ndBids", header: "2nd Bids", type: "date" },
];

const ThirdBidLeftColumnsDefs: any = {
  Out: { label: "2nd Bid Out", type: "date" },
  Due: { label: "2nd Bid Out", type: "date" },
};

const ThirdBidData: any = {
  out: { ordered: "10/12/2025", installed: "10/18/2025" },
  due: { ordered: "10/12/2025", installed: "10/18/2025" },
};

export function BidsTab() {
  const value = "";
  const [checked, setChecked] = useState(false);

  return (
    <div className="grid grid-cols-12 gap-4 mt-7 relative">
      {/* Top Right Common Buttons - Fixed positionigng */}
      <div className="absolute -top-8 right-0 flex gap-2 z-10">
        <CommonButton
          icon="pi pi-download"
          tooltip="Export PDF"
          className="w-10 h-10 flex items-center justify-center text-2xl leading-none border border-border-gray rounded-md bg-white hover:bg-gray-50"
        />
        <CommonButton
          icon="pi pi-print"
          tooltip="Print"
          className="w-10 h-10 flex items-center justify-center text-2xl leading-none border border-border-gray rounded-md bg-white hover:bg-gray-50"
        />
      </div>

      {/* Left side - 8 columns */}
      <div className="col-span-8">
        <MatrixPrimeTable
          data={bidData}
          colDefinitions={bidColumns}
          leftColumnsDefs={bidMetaFields}
          dropdownWidth="w-[21vw]"
          matrixTableSpace="border-spacing-y-4 gap-x-50"
          inputFieldWidth="w-[16vw]"
        />
      </div>

      {/* Vertical divider */}
      <div className="col-span-1 flex justify-center">
        <div className="border-l-2 border-dotted border-gray-300 h-full"></div>
      </div>

      {/* Right side - 3 columns */}
      <div className="col-span-3 space-y-4 mt-5">
        <MatrixPrimeTable
          data={secondBidData}
          colDefinitions={SecondBidColumns}
          leftColumnsDefs={secondBidLeftColumnsDefs}
        />
        <MatrixPrimeTable
          data={ThirdBidData}
          colDefinitions={ThirdBidColumns}
          leftColumnsDefs={ThirdBidLeftColumnsDefs}
        />
        <div className="ml-12 justify-center">
          <Checkbox
            onChange={(e) => setChecked(e.checked ?? false)}
            checked={checked}
          ></Checkbox>
          <label
            htmlFor="status"
            className="text-sm text-gray-700 text-right ml-5"
          >
            Bidding Close
          </label>
        </div>
      </div>
    </div>
  );
}

export default BidsTab;
