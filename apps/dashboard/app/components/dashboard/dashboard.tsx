import React from "react";
import { CommonButton } from '@libs/ui';
import { Card } from "primereact/card";
import { useNavigate } from 'react-router-dom';

function DashboardPage() {
    const navigate = useNavigate();
  const cards = [
    {
      title: "Project Cost Estimator",
      count: "100 estimations", // Replace with actual API res
      description:
        "Create detailed cost estimates for new store construction and renovation projects.",
      buttonText: "View estimations",
      icon: "pi pi-home", // Replace with actual icon
      buttonColor: "bg-pink-100 text-pink-600",
      action: () => navigate('/'),
    },
    {
      title: "Construction Scheduler",
      count: "15 schedules",
      description:
        "Advanced construction cost analysis and project timeline management.",
      buttonText: "Launch Application",
      icon: "pi pi-wrench",
      buttonColor: "bg-pink-100 text-pink-600",
    },
    {
      title: "Airfare",
      count: "10 projects",
      description: "View all regularly sent insights.",
      buttonText: "All email insights",
      icon: "pi pi-wrench",
      buttonColor: "bg-pink-100 text-pink-600",
    },
  ];

  return (
    <div className="p-8 bg-white min-h-screen">
      <h1 className="text-3xl font-bold text-pink-600 mb-2">
        Welcome to the GNC Construction Management
      </h1>
      <p className="text-gray-600 mb-8">
        Choose an application to get started with your construction project
        management tasks.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <Card
            key={index}
            className="relative shadow-sm hover:shadow-md transition border border-gray-200 rounded-xl"
            title={
              <div className="flex items-center gap-2 text-lg font-semibold">
                {/* <span className="text-2xl">{card.icon}</span> */}
                <i className={`${card.icon} text-xl text-pink-600`} />
                {card.title}
              </div>
            }
            subTitle={
              <span className="absolute top-4 right-4 bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                {card.count}
              </span>
            }
            footer={
              <div className="mt-4">
                <CommonButton
                  onClick={card.action}
                  value={card.buttonText}
                  className={`text-sm font-medium py-2 px-4 rounded cursor-pointer ${card.buttonColor}`}
                />
              </div>
            }
          >
            <p className="text-sm text-gray-600">{card.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage