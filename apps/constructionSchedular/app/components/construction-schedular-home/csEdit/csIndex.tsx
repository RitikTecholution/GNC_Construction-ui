import React, { useEffect, useState, useRef, useCallback } from "react";
import { SiteDetails } from "./site-details";
import SiteConstructionDetails from "./construction-details";
import { Navbar } from "../../layout/navbar";
import { apiConnector } from "@libs/services";
import { useQuery } from "@tanstack/react-query";
import { useConstructionSchedulerData } from "../../../services/construction-schedular-form/cs.form.services";
import { toast } from "react-hot-toast";
import { ProgressSpinner } from "primereact/progressspinner";
import ProjectTabs from "./minute-details-tabs";
import { useSiteConstructionDetails } from "../../../services/construction-schedular-form/cs.form.services";

function ConstructionSchedularEdit() {
  const params = new URLSearchParams(window.location.search);
  const [currentEstimation, setCurrentEstimation] = useState<number>(
    params.get("estimationNumber") ? Number(params.get("estimationNumber")) : 66
  );
  const [headerState, setHeaderState] = useState<string>("closed");
  const [storeHeader, setStoreHeader] = useState<string>("");
  // API call using TanStack Query
  const { data, isLoading, error, refetch } =
    useConstructionSchedulerData(currentEstimation);

  const {
    data: siteConstructionDetails,
    isLoading: isConstructionLoading,
    error: constructionDetailsError,
    refetch: refetchSiteConstructionDetails,
  } = useSiteConstructionDetails(currentEstimation);

  // Log data when it changes
  useEffect(() => {
    if (data) {
      console.log("Construction scheduler data updated:", data.data);
      setHeaderState(data.data.header.status || "closed");
      setStoreHeader(data.data.header.storeType || "");
    }
  }, [data]);
  
  // Handle loading state
  if (isLoading || isConstructionLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <ProgressSpinner
          style={{ width: "50px", height: "50px" }}
          strokeWidth="8"
          fill="var(--surface-ground)"
          animationDuration=".5s"
        />
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="text-red-500 text-xl mb-4">
          Error loading construction scheduler data
        </div>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
        >
          Retry
        </button>
      </div>
    );
  }

  // Main render
  const navigateLeft = () => {
    const neighbors = data.data.neighbors;
    if (neighbors.hasPrevious) {
      setCurrentEstimation(neighbors.prevCenterNbr);
      window.history.replaceState(
        null,
        "",
        `?estimationNumber=${neighbors.prevCenterNbr}`
      );
    } else {
      toast.error("No previous estimation available");
    }
  };
  //   Navigate right function can be added similarly
  const navigateRight = () => {
    const neighbors = data.data.neighbors;
    if (neighbors.hasNext) {
      setCurrentEstimation(neighbors.nextCenterNbr);
      window.history.replaceState(
        null,
        "",
        `?estimationNumber=${neighbors.nextCenterNbr}`
      );
    } else {
      toast.error("No next estimation available");
    }
  };
  return (
    <div>
      <Navbar
        storeHeader={storeHeader}
        header={headerState}
        navigateLeft={navigateLeft}
        navigateRight={navigateRight}
        estimationNumber={currentEstimation}
      />
      <div className="p-2 space-y-2 bg-white rounded-lg shadow-md">
        <div className="p-2 bg-orange-100 rounded-lg shadow-sm">
          <SiteDetails data={data} />
          <SiteConstructionDetails data={siteConstructionDetails.data} />
          <ProjectTabs />
        </div>
      </div>
    </div>
  );
}

export default ConstructionSchedularEdit;
