import * as React from "react";
import { BackNavigation } from "@libs/ui";
import { ComponentHeaderTitle } from "@libs/ui";
import { TreeTable } from "primereact/treetable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import { TreeNode } from "primereact/treenode";
import { useState } from "react";
export interface IAppProps {
  string?: string;
}

export function GloablMacroValueTable(props: IAppProps) {
  const [nodes] = useState<TreeNode[]>([
    // Construction Macros
    {
      key: "0",
      data: { macro: "Construction", cost: "234" },
      children: [
        { key: "0-0", data: { macro: "Accent Lighting", cost: "$400.00" } },
        { key: "0-1", data: { macro: "Cashwrap", cost: "$400.00" } },
        { key: "0-2", data: { macro: "Exit Lighting", cost: "$400.00" } },
        {
          key: "0-3",
          data: { macro: "Electrical Panel & Transformer", cost: "$400.00" },
        },
        { key: "0-4", data: { macro: "Flooring", cost: "$3,500.00" } },
        { key: "0-5", data: { macro: "HVAC Installation", cost: "$7,200.00" } },
      ],
    },

    // Pre-Construction Macros
    {
      key: "1",
      data: { macro: "Pre-Construction", cost: "800" },
      children: [
        { key: "1-0", data: { macro: "Site Survey", cost: "$1,200.00" } },
        { key: "1-1", data: { macro: "Soil Testing", cost: "$950.00" } },
        {
          key: "1-2",
          data: { macro: "Architectural Design", cost: "$5,000.00" },
        },
        {
          key: "1-3",
          data: { macro: "Engineering Consultation", cost: "$3,800.00" },
        },
        {
          key: "1-4",
          data: { macro: "Permits & Approvals", cost: "$2,000.00" },
        },
      ],
    },

    // Post-Construction Macros
    {
      key: "2",
      data: { macro: "Post-Construction", cost: "600" },
      children: [
        { key: "2-0", data: { macro: "Final Inspection", cost: "$1,100.00" } },
        {
          key: "2-1",
          data: { macro: "Punch List Completion", cost: "$1,600.00" },
        },
        {
          key: "2-2",
          data: { macro: "Cleaning & Debris Removal", cost: "$800.00" },
        },
        {
          key: "2-3",
          data: { macro: "Furniture Installation", cost: "$4,500.00" },
        },
        {
          key: "2-4",
          data: { macro: "Warranty & Handover", cost: "$1,200.00" },
        },
      ],
    },

    // Electrical Macros
    {
      key: "3",
      data: { macro: "Electrical", cost: "400" },
      children: [
        { key: "3-0", data: { macro: "Main Panel Setup", cost: "$6,500.00" } },
        { key: "3-1", data: { macro: "Wiring & Cabling", cost: "$4,200.00" } },
        {
          key: "3-2",
          data: { macro: "Emergency Lighting", cost: "$1,800.00" },
        },
        { key: "3-3", data: { macro: "Power Outlets", cost: "$900.00" } },
        { key: "3-4", data: { macro: "Backup Generator", cost: "$8,200.00" } },
      ],
    },

    // Plumbing Macros
    {
      key: "4",
      data: { macro: "Plumbing", cost: "200" },
      children: [
        { key: "4-0", data: { macro: "Piping & Drainage", cost: "$3,300.00" } },
        { key: "4-1", data: { macro: "Water Heaters", cost: "$2,500.00" } },
        { key: "4-2", data: { macro: "Restroom Plumbing", cost: "$1,700.00" } },
        {
          key: "4-3",
          data: { macro: "Sprinkler Connection", cost: "$2,200.00" },
        },
        { key: "4-4", data: { macro: "Utility Hookups", cost: "$1,400.00" } },
      ],
    },
  ]);

  const [globalFilter, setGlobalFilter] = useState("");
  const [selectedPhase, setSelectedPhase] = useState(null);

  const phases = [
    { label: "Construction", value: "construction" },
    { label: "Pre-Construction", value: "pre-construction" },
    { label: "Post-Construction", value: "post-construction" },
  ];
  const renderHeader = () => {
    return (
      <div className="flex justify-between items-center w-full">
        {/* Search box */}
        <h2 className="text-4xl">Construction</h2>
        <div>
          <span className="p-input-icon-left">
            <i className="pi pi-search" />
            <InputText
              type="search"
              placeholder="Search"
              onInput={(e) => setGlobalFilter(e.currentTarget.value)}
              className="w-64"
            />
          </span>

          {/* Dropdown Filter */}
          <Dropdown
            value={selectedPhase}
            options={phases}
            onChange={(e) => setSelectedPhase(e.value)}
            placeholder="Electrical"
            className="w-52"
          />
        </div>
      </div>
    );
  };
  return (
    <div className="w-11/12 m-auto mt-5">
      <BackNavigation
        textMessage="Back to Project Cost Estimator"
        onBackClick={() => {console.log('Back button clicked');
        }}
      />
      <ComponentHeaderTitle
        title="Global Macro Values"
        subTitle="Manage global macro values"
      />
      <TreeTable
        value={nodes}
        globalFilter={globalFilter}
        header={renderHeader()}
        className="p-datatable-sm"
      >
        <Column field="macro" header="Macro" expander />
        <Column field="cost" header="Default Value" />
        <Column
          header="Actions"
          body={() => (
            <div className="flex gap-2">
              <Button
                icon="pi pi-pencil"
                className="p-button-sm p-button-text"
              />
              <Button
                icon="pi pi-check"
                className="p-button-sm p-button-success p-button-text"
              />
              <Button
                icon="pi pi-times"
                className="p-button-sm p-button-danger p-button-text"
              />
            </div>
          )}
        />
      </TreeTable>
    </div>
  );
}
