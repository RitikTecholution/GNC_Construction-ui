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
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { useNavigate } from "react-router-dom";
import { globalMacro } from "@libs/ui";
import { globalMacroPreConstruction } from "@libs/ui";
import { TabSwitch } from "@libs/ui";
export interface IAppProps {
  string?: string;
}

export function GloablMacroValueTable(props: IAppProps) {
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState("Construction");
  const [nodes] = useState<TreeNode[]>(currentTab === 'Construction' ?globalMacro: globalMacroPreConstruction);
  const [isEditActive, setIsEditActive] = useState(false);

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
        <h2 className="text-2xl text-[#020617]">Construction</h2>
        <div className="flex gap-4">
          <span className="p-input-icon-left flex gap-2">
            <IconField iconPosition="left">
              <InputIcon className="pi pi-search"> </InputIcon>
              <InputText
                type="search"
                placeholder="Search"
                onInput={(e) => setGlobalFilter(e.currentTarget.value)}
                className="w-96"
              />
            </IconField>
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

  const actionTemplate = (rowData: any, { rowNode }: any) => {
    // show only for leaf nodes (no children)
    if (!rowData?.children) {
      return (
        <div className="flex gap-2">
          {isEditActive ? (
            <>
              <Button
                icon="pi pi-check"
                className="p-button-sm p-button-success p-button-text"
              />
              <Button
                onClick={() => setIsEditActive(false)}
                icon="pi pi-times"
                className="p-button-sm p-button-danger p-button-text"
              />
            </>
          ) : (
            <button
              className="bg-transparent border-[1px] border-gray-400 py-1 px-4 text-black hover:bg-gray-200 rounded-lg"
              onClick={() => setIsEditActive(true)}
            >Edit</button>
          )}
        </div>
      );
    }
    return null; // no buttons for parent rows
  };

  return (
    <div className="w-11/12 m-auto mt-5">
      <BackNavigation
        textMessage="Back to Project Cost Estimator"
        onBackClick={() => {
          navigate("/");
        }}
      />
      <ComponentHeaderTitle
        title="Global Macro Values"
        subTitle="Manage global macro values"
      />
      <div className="card">
      <TabSwitch  tabs={["Construction",'Pre-Construction']} activeTab={currentTab} onTabChange={(value: string) => setCurrentTab(value) } />
        </div>
      <TreeTable
        value={nodes}
        globalFilter={globalFilter}
        header={renderHeader()}
        paginator
        rows={5}
        className="p-datatable-sm border-[1px] border-gray-300 rounded-xl mt-4"
      >
        <Column
          field="macro"
          header="Macross"
          expander
          headerClassName="text-gray-400"
        />
        <Column
          field="cost"
          header="Default Value"
          headerClassName="text-red-400"
        />
        <Column header="" body={actionTemplate} />
      </TreeTable>
    </div>
  );
}
