import React, { useEffect, useState, useRef, useCallback } from "react";
import { SiteDetails } from "./site-details";
import SiteConstructionDetails from "./construction-details";
import { Navbar } from "../../layout/navbar";

function ConstructionSchedularEdit() {
  return (
    <div>
      <Navbar />
      <div className="p-6 space-y-5 bg-white rounded-lg shadow-md">
        <div className="p-2 bg-orange-100 rounded-lg shadow-sm">
          <SiteDetails />
          <SiteConstructionDetails />
        </div>
      </div>
    </div>
  );
}

export default ConstructionSchedularEdit;
