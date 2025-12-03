
import React from "react";
import { CommonButton } from '@libs/ui';
import { Card } from "primereact/card";
import { useNavigate } from 'react-router-dom';
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { estimationService } from "../../service.instances";
import { ProgressSpinner } from "primereact/progressspinner";
// eslint-disable-next-line @nx/enforce-module-boundaries
import { IMicroFrontendApi, MF_EVENTS } from "../../../../../apps/construction/app/utils/constants";
import { useAuthStore } from "@libs/store";


function DashboardPage() {
  const mfApi = window.hostMicroFrontendApi;
  const navigate = useNavigate();
  const { data, isLoading, isError, error } = useQuery<any>({
    queryKey: ["estimationsCount"],
    queryFn: () => estimationService.findAllEstimations(),
    placeholderData: keepPreviousData,
    staleTime: 1000,
    gcTime: 1000,
    retry: 2,
    refetchOnWindowFocus: false,
    structuralSharing: false
  });

  
  const estimationCount = data?.data?.meta?.totalCount ?? 0;
   // fetch me API data from store to pass to child componentss
  const permisison = useAuthStore((state) => state.rolePermissions);
  const isViewEstimatioEnable = useAuthStore((state) => state.isAdminRole)
  // console.log("dashboard amdin role check", isViewEstimatioEnable)
  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
      >
        <ProgressSpinner />
      </div>
    );
  }

  if (isError) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          color: '#dc2626'
        }}
      >
        <p>Error loading dashboard data: {error.message || "Unknown error"}</p>
      </div>
    );
  }

  const cards = [
    {
      title: "Project Cost Estimator",
      count: `${estimationCount} estimations`,
      description:
        "Create detailed cost estimates for new store construction and renovation projects.",
      buttonText: "View estimations",
      icon: "pi pi-home",
      buttonColor: "#fce7f3",
      buttonTextColor: "#db2777",
      disabled: !isViewEstimatioEnable, //  TODO: for now disabling the RBAC for Dashboard 
      action: () => {
        // window.location.href = `${window.location.origin}/mode/GNC_PCE%20Mode`;
        mfApi.dispatch(MF_EVENTS.SWITCH_CURRENT_MODE, {
          triggerModeName : "GNC_PCE Mode",
        });
      },
    },
    {
      title: "Construction Scheduler",
      count: "0 schedules",
      description: "Advanced construction cost analysis and project timeline management.",
      buttonText: "Launch Application",
      icon: "pi pi-wrench",
      buttonColor: "#fce7f3",
      buttonTextColor: "#db2777",
      disabled: true, // Add this flag
      action: () => console.log("Scheduler Clicked"),
    },
  ];

  return (
    <div
      style={{
        padding: "2rem",
        backgroundColor: "white",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          fontSize: "1.875rem",
          fontWeight: "bold",
          color: "#db2777",
          marginBottom: "0.5rem",
        }}
      >
        Welcome to the GNC Construction Management
      </h1>
      <p
        style={{
          color: "#4b5563",
          marginBottom: "2rem",
        }}
      >
        Choose an application to get started with your construction project
        management tasks.
      </p>

      <div
        style={{
          display: "grid",
          gap: "1.5rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        }}
      >
        {cards.map((card, index) => (
          <Card
            key={index}
            style={{
              position: "relative",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              border: "1px solid #e5e7eb",
              borderRadius: "0.75rem",
              padding: "1rem",
              transition: "box-shadow 0.3s ease",
            }}
            title={
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "1.125rem",
                  fontWeight: "600",
                }}
              >
                <i
                  className={card.icon}
                  style={{ fontSize: "1.25rem", color: "#db2777" }}
                />
                {card.title}
              </div>
            }
            subTitle={
              <span
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                  backgroundColor: "#f3f4f6",
                  color: "#4b5563",
                  fontSize: "0.75rem",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "9999px",
                }}
              >
                {card.count}
              </span>
            }
            footer={
              <div style={{ marginTop: "1rem" }}>
                <CommonButton
                  onClick={!card.disabled ? card.action : undefined}
                  value={card.buttonText}
                  disabled={card.disabled}
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.375rem",
                    cursor: card.disabled ? "not-allowed" : "pointer",
                    backgroundColor: card.disabled
                      ? "#e5e7eb"
                      : card.buttonColor,
                    color: card.disabled ? "#9ca3af" : card.buttonTextColor,
                    border: "none",
                    opacity: card.disabled ? 0.6 : 1,
                  }}
                />
              </div>
            }
          >
            <p style={{ fontSize: "0.875rem", color: "#4b5563" }}>
              {card.description}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage