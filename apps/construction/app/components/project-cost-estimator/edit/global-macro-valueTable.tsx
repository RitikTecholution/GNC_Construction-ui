import * as React from "react";
import { BackNavigation } from "@libs/ui";
import { ComponentHeaderTitle } from "@libs/ui";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import { TreeNode } from "primereact/treenode";
import { useState } from "react";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { useNavigate } from "react-router-dom";
import { globalMacro } from "@libs/ui";
import { ProgressSpinner } from "primereact/progressspinner";
import { TabSwitch } from "@libs/ui";
import { Accordion, AccordionTab } from "primereact/accordion";
import { useDefaultValues } from "./api";
import { useDebounce } from "@libs/utils";
import { apiConnector } from "@libs/services";
import { toast } from "react-hot-toast";
export interface IAppProps {
  string?: string;
}

export function GloablMacroValueTable(props: IAppProps) {
  const navigate = useNavigate();
  const BASE_URL = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";
  const [currentTab, setCurrentTab] = useState("Pre-Construction");
  const [macroData, setMacroData] = useState([{}] as any);
  const [isEditActive, setIsEditActive] = useState(false);
  const [editedRowKey, setEditedRowKey] = useState<string | null>(null);

  const [globalFilter, setGlobalFilter] = useState("");
  const [selectedEditVariableValue, setSelectedEditVariableValue] =
    useState("");
  const debounceSearch = useDebounce(globalFilter, 500);
  const { data, isLoading, error } = useDefaultValues(
    currentTab === "Pre-Construction" ? "PRECON" : "CON",
    debounceSearch
  );

  React.useEffect(() => {
    if (data && data.data) {
      setMacroData(data.data.macros.items);
    }
  }, [data]);
  const phases = [
    { label: "Construction", value: "construction" },
    { label: "Pre-Construction", value: "pre-construction" },
    { label: "Post-Construction", value: "post-construction" },
  ];

  const updateMacroValue = async (ruleId: string, rateOrValue: string) => {
    const res = await apiConnector(
      "PATCH",
      `${BASE_URL}/admin/default-values`,
      {
        items: [
          {
            ruleId,
            rateOrValue,
          },
        ],
      }
    );
    return res.data;
  };
  const Loader = () => (
    <div className="card w-full h-screen flex items-center justify-center">
      <ProgressSpinner
        style={{ width: "50px", height: "50px" }}
        strokeWidth="8"
        fill="var(--surface-ground)"
        animationDuration=".5s"
      />
    </div>
  );
  const renderHeader = () => {
    return (
      <div className="flex justify-between items-center w-full bg-white">
        {/* Search box */}
        <h2 className="text-2xl text-[#020617]">{currentTab}</h2>
        <div className="flex gap-4">
          <span className="p-input-icon-left flex gap-2">
            <IconField iconPosition="left">
              <InputIcon className="pi pi-search ml-2"> </InputIcon>
              <InputText
                type="search"
                placeholder="Search"
                value={globalFilter}
                onInput={(e) => setGlobalFilter(e.currentTarget.value)}
                className="w-96 ml-2 p-2 pl-8 border-[1px] border-gray-300 rounded-md"
              />
            </IconField>
          </span>

          {/* Dropdown Filter */}
          {/* <Dropdown
            value={selectedPhase}
            options={phases}
            onChange={(e) => setSelectedPhase(e.value)}
            placeholder="Electrical"
            className="w-52"
          /> */}
        </div>
      </div>
    );
  };

  const handleMacroUpdate = (ruleId: string, rateOrValue: string) => {
    const toastId = toast.loading("Updating value...");
    updateMacroValue(ruleId, rateOrValue)
      .then(() => {
        toast.success("Value updated successfully", { id: toastId });
        setEditedRowKey(null);
      })
      .catch(() => {
        toast.error("Error updating value", { id: toastId });
      });
  };

  const handleValueChange = (
    macroIndex: number,
    ruleIndex: number,
    newValue: string
  ) => {
    setMacroData((prev: any[]) =>
      prev.map((macro, mIdx) =>
        mIdx === macroIndex
          ? {
              ...macro,
              rules: macro.rules.map((rule: any, rIdx: number) =>
                rIdx === ruleIndex ? { ...rule, rateOrValue: newValue } : rule
              ),
            }
          : macro
      )
    );
  };

  function parseExpression(expr: any): string {
  if (expr.var) {
    return expr.var.toUpperCase();
  }
  if (expr.const !== undefined) {
    return expr.const.toString();
  }
  if (expr.rate) {
    return ""; // leave empty so join() just adds one *
  }

  if (expr.multiply) {
    // filter out blanks (rate will return "")
    const parts = expr.multiply
      .map((e:any) => parseExpression(e))
      .filter((p:any) => p !== "");

    return `(${parts.join(" * ")}) *`; // only one trailing *
  }

  if (expr.divide) {
    const parts = expr.divide.map((e:any) => parseExpression(e));
    return `(${parts.join(" / ")})`;
  }

  return "";
}


  return (
    <div className="w-11/12 m-auto mt-6">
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
        <TabSwitch
          tabs={["Pre-Construction", "Construction"]}
          activeTab={currentTab}
          onTabChange={(value: string) => setCurrentTab(value)}
        />
      </div>

      <div className="flex w-full flex-col gap-2 justify-between items-center mt-4 border-gray-200 rounded-2xl p-4 bg-white shadow-sm">
        <div className="w-full">{renderHeader()}</div>
        <div className="w-full space-y-2 mt-4">
          {isLoading
            ? Loader()
            : macroData.length > 0 &&
              macroData.map((data: any, index: number) => (
                <Accordion activeIndex={index} key={index}>
                  <AccordionTab header={data?.name as any}>
                    {/* Header */}
                    <div className="grid grid-cols-3 text-surface-500 font-medium text-lg pb-2">
                      <div className="text-left">IF LOCATION IS</div>
                      <div className="text-center">DEFAULT COST</div>
                      <div className="text-right">ACTION</div>
                    </div>

                    {/* Rows */}
                    <div>
                      {data?.rules?.length > 0 &&
                        data.rules.map((info: any, idx: number) => (
                          <div
                            key={idx}
                            className="grid border-b-1 border-b-gray-300 grid-cols-3 text-[#64748B] text-base font-semibold py-4"
                          >
                            <div className="text-left text-surface-900">
                              {info.keyLabel}
                            </div>
                            <div className="text-center flex items-center justify-center gap-2">
                              {info.formulaKind === "MULTIPLY"
                                ? `${info.baseField} *`
                                : info.formulaKind === "EXPRESSION"
                                ? (() => {
                                  const parsed = parseExpression(
                                    JSON.parse(info.expression)
                                  );
                                  return parsed;
                                })()                                : null}
                              <span>
                                <InputText
                                  type="number"
                                  className="w-32 border pt-2 pb-2 border-gray-300 text-center"
                                  readOnly={editedRowKey !== info.keyLabel}
                                  onChange={(e) =>
                                    handleValueChange(
                                      index,
                                      idx,
                                      e.target.value
                                    )
                                  }
                                  value={info.rateOrValue}
                                />
                              </span>
                            </div>
                            <div className="text-right flex justify-end border-gray-300 text-sm text-black cursor-pointer">
                              {editedRowKey === info.keyLabel ? (
                                <div className="flex items-center gap-4">
                                  <i
                                    onClick={() =>
                                      handleMacroUpdate(
                                        info.ruleId,
                                        info.rateOrValue
                                      )
                                    }
                                    className="pi pi-check border-1 rounded-md border-gray-300 p-2"
                                    style={{ color: "green" }}
                                  ></i>
                                  <i
                                    onClick={() => {
                                      setEditedRowKey(null);
                                      handleValueChange(
                                        index,
                                        idx,
                                        selectedEditVariableValue
                                      );
                                    }}
                                    className="pi pi-times border-1 rounded-md border-gray-300 p-2"
                                    style={{ color: "red" }}
                                  ></i>
                                </div>
                              ) : (
                                <span
                                  onClick={() => {
                                    setEditedRowKey(info.keyLabel);
                                    setSelectedEditVariableValue(
                                      info.rateOrValue
                                    );
                                  }}
                                  className="w-14 border-[0.5px] border-solid text-black h-8 border-gray-500 shadow-sm cursor-pointer font-semibold rounded-md flex justify-center items-center hover:text-white hover:bg-[#60A5FA]"
                                >
                                  Edit
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  </AccordionTab>
                </Accordion>
              ))}
        </div>
      </div>
    </div>
  );
}
