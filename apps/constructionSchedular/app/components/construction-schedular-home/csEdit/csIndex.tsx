import React, { useEffect, useState, useRef, useCallback } from "react";
import  {SiteDetails}  from "./site-details";
import SiteConstructionDetails from "./construction-details";

function ConstructionSchedularEdit() {

    return(
        <div className="p-6 space-y-5 bg-orange-50 rounded-lg shadow-md">
            <SiteDetails />
             <SiteConstructionDetails />
        </div>
    )
}

export default ConstructionSchedularEdit;