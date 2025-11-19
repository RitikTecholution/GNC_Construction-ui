import React, { useEffect, useState, useRef, useCallback } from "react";
import { SiteDetails } from "./site-details";
import SiteConstructionDetails from "./construction-details";
import { Navbar } from "../../layout/navbar";
import { apiConnector } from "@libs/services";
import { useQuery } from "@tanstack/react-query";
import { useConstructionSchedulerData } from "../../../services/construction-schedular-form/cs.form.services";

function ConstructionSchedularEdit() {
  // API call using TanStack Query
  const { data, isLoading, error, refetch } = useConstructionSchedulerData();

  // Log data when it changes
  useEffect(() => {
    if (data) {
      console.log("Construction scheduler data updated:", data);
    }
  }, [data]);

  // Handle loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500"></div>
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

  return (
    <div>
      <Navbar />
      <div className="p-6 space-y-5 bg-white rounded-lg shadow-md">
        <div className="p-2 bg-orange-100 rounded-lg shadow-sm">
          <SiteDetails data={data} />
          <SiteConstructionDetails />
        </div>
      </div>
    </div>
  );
}

export default ConstructionSchedularEdit;
