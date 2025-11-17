import React, { useEffect, useState, useRef, useCallback } from "react";
import { SiteDetails } from "./site-details";
import SiteConstructionDetails from "./construction-details";

function ConstructionSchedularEdit() {
  return (
    <div className="p-6 space-y-5 bg-white rounded-lg shadow-md">
      <div className="p-2 bg-orange-100 rounded-lg shadow-sm">
        <SiteDetails />
        <SiteConstructionDetails />
      </div>
    </div>
  );
}

export default ConstructionSchedularEdit;
