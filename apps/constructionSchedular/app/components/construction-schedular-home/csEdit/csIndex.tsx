import React, { useEffect, useState, useRef, useCallback } from "react";
import  {SiteDetails}  from "./site-details";
import SiteConstructionDetails from "./construction-details";
import ProjectTabs from "./minute-details-tabs";

function ConstructionSchedularEdit() {

    return(
        <div className="p-6 space-y-5 bg-orange-50 rounded-lg shadow-md">
            <SiteDetails />
        </div>
    )
}

export default ConstructionSchedularEdit;