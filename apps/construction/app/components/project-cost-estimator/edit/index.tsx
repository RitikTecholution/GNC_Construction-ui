import React, { useEffect, useState, useRef } from "react";
import Construction, { ConstructionRef } from "./construction";
import DocumentsProvided, { DocumentsProvidedRef } from "./documents-provided";
import Navbar from "../../common/navbar";
import PreConstruction, { PreConstructionRef } from "./pre-construction";
import ProjectDetails, { ProjectDetailsRef } from "./project-details";
import TotalCostEstimation from "./total-cost-estimation";
import {
  ConstructionData,
  Estimation,
  PreConstructionData,
} from "@libs/services";
import { ProgressSpinner } from "primereact/progressspinner";
import { BLANK_TEMPLATE } from "../../../utils/data/blank-estimation";
import { useApi } from "./api";
import { ProjectDetailsData } from "@libs/ui";
import { replaceEmptyStringWithNull, useDebouncedCallback } from "@libs/utils";
import { BreadCrumb } from 'primereact/breadcrumb';
import { useParams, useNavigate } from "react-router-dom";


function ProjectCostEstimatorEdit() {
  const navigate = useNavigate();
  const [estimation, setEstimation] = useState(BLANK_TEMPLATE);
  const [unlockSegments, setUnlockSegments] = useState(false);
  const [cityFactorValue, setCityFactorValue] = useState(0);
  
  const [evaluatedPreConstructionData, setPreConstructionEvaluatedData] =
    useState<PreConstructionData>({} as PreConstructionData);
  const [evaluatedConstructionData, setConstructionEvaluatedData] =
    useState<any>({});

  // refs for all components
  const projectDetailsRef = useRef<ProjectDetailsRef>(null);
  const preConstructionRef = useRef<PreConstructionRef>(null);
  const constructionRef = useRef<ConstructionRef>(null);
  const documentsProvidedSectionRef = useRef<DocumentsProvidedRef>(null);

  // for totals
  const [computedTotals, setComputedTotals] = useState({
    preConstructionTotal: 0,
    constructionTotal: 0,
    grandTotal: 0,
  });

  const resetConstrutionAndPreConstructionData = () => {
    setPreConstructionEvaluatedData({} as PreConstructionData);
    setConstructionEvaluatedData({} as ConstructionData);
  };

  const {
    data,
    createMutation,
    evaluateMutation,
    updateMutation,
    isLoading,
    dropdownsData,
  } = useApi(setEstimation, resetConstrutionAndPreConstructionData);

  const handleCheckBoxDataChange = (
    section: "preConstruction" | "construction",
    sectionName: keyof PreConstructionData | keyof ConstructionData,
    fieldName: string,
    value: { isChecked: boolean; value: number }
  ) => {
    if (section === "construction") {
      setConstructionEvaluatedData((prev: any) => {
        if (sectionName === "cityFactor") {
          // Directly set cityFactor field (not nested inside another cityFactor)
          return {
            ...prev,
            cityFactor: value,
          };
        } else {
          return {
            ...prev,
            [sectionName]: {
              ...(prev[sectionName] || {}),
              [fieldName]: value,
            },
          };
        }
      });
    }
    
     else if (section === "preConstruction") {
      setPreConstructionEvaluatedData((prev: any) => {
        return {
          ...prev,
          [sectionName]: {
            ...(prev[sectionName as keyof PreConstructionData] || {}),
            [fieldName]: value,
          },
        };
      });
    }
  };

  const onChangeCallback = () => {
    // TODO: onChange changes 
    if(unlockSegments){
      setPreConstructionEvaluatedData(estimation.preConstruction);
      setConstructionEvaluatedData(estimation.construction);
    }
  };

  const params = new URLSearchParams(window.location.search);
  const search = params.get("search") || "";
  const searchField = params.get("searchField") || "";
  const page = parseInt(params.get("page") || "0", 10);
  const queryString = `?search=${encodeURIComponent(search)}&searchField=${encodeURIComponent(searchField)}&page=${page}`;

  // Build breadcrumb items
  const recentEstimations = {
    label: "Recent Estimations",
    command: () => navigate(`/recent-estimations${queryString}`)
  };

  const siteName = [
    {
      label: data?.data?.projectDetails?.siteName || "New Estimation",
    },
  ];

  useEffect(() => {
    if (
      Object.keys(evaluatedPreConstructionData).length ||
      Object.keys(evaluatedConstructionData).length
    ) {
      debouncedMutate();
    }
  }, [evaluatedPreConstructionData, evaluatedConstructionData]);

  useEffect(() => {
    if (estimation && estimation.preConstruction && estimation.construction) {
      calculateTotals();
    }
  }, [estimation]);

  const [debouncedMutate] = useDebouncedCallback(() => {
    const projectDetailsData = replaceEmptyStringWithNull(projectDetailsRef.current?.getFormData());
    const payload: any = {
      projectDetails: projectDetailsData,
    };

    // Only include if not empty
    if (Object.keys(evaluatedPreConstructionData || {}).length > 0) {
      payload.preConstruction = evaluatedPreConstructionData;
    }

    if (Object.keys(evaluatedConstructionData || {}).length > 0) {
      payload.construction = evaluatedConstructionData;
    }

    evaluateMutation.mutate(payload);
  }, 10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const projectDetailsData = projectDetailsRef.current?.getFormData();

    if (projectDetailsData?.estimationNumber !== "") {
      let data;
    
      if (!unlockSegments) {
        // Minimal update before segments are unlocked
        data = {
          estimationNumber: projectDetailsData.estimationNumber,
          projectDetails: projectDetailsData,
        };
      } else {
          const constructionData = constructionRef.current?.getAllData() || {};
          console.log("constructionData, ", constructionData)
    
          // Fix cityFactor nesting if needed
          if (
            constructionData.cityFactor &&
            constructionData.cityFactor.cityFactor
          ) {
            console.log("constructionData.cityFactor", constructionData.cityFactor)
            constructionData.cityFactor = constructionData.cityFactor.cityFactor;
          }
          const documentsProvidedData =
            documentsProvidedSectionRef.current?.getAllData();
          let constructionCostInclusions =
            documentsProvidedData?.constructionCostInclusions || {};

          if ("fields" in constructionCostInclusions) {
            const { fields, ...rest } = constructionCostInclusions;
            constructionCostInclusions = { ...fields, ...rest };
          }

        data = {
          estimationNumber: projectDetailsData.estimationNumber,
          projectDetails: projectDetailsData,
          preConstruction: preConstructionRef.current?.getAllData(),
          construction: constructionData,
          documentsProvided:documentsProvidedSectionRef.current?.getAllData().documentsProvided,
          constructionCostInclusions: constructionCostInclusions,
          totals: computedTotals,
          unlockSegments: unlockSegments,
        };
      }
    
      console.log("update");
      updateMutation.mutate(replaceEmptyStringWithNull(data));
    } else {
      console.log("create");
      createMutation.mutate(projectDetailsRef.current?.getChangedValues());
    }
    // Call evaluation with full payload on submit as well
    // evaluationMethod(evaluationPayLoad as any);
  };

  useEffect(() => {
    if (data && data.data) {
      setEstimation(data.data as Estimation);
      setUnlockSegments(data.data.unlockSegments);
    }
  }, [data]);

  // city factor & over head and Proft cost Totals
  const rawFactor = estimation.projectDetails?.factor;
  const factor = isNaN(Number(rawFactor)) ? 0 : Number(rawFactor);

  // Get base construction total (excludes City Factor) safely
  const constructionBaseTotal =
    constructionRef.current?.getBaseConstructionTotal?.() ?? 0;
  const constructionBaseTotalNum =
    typeof constructionBaseTotal === "string"
      ? parseFloat(constructionBaseTotal)
      : constructionBaseTotal;

  // Calculate totals
  console.log("constructionBaseTotalNum", constructionBaseTotalNum)
  const cityFactorCostValue = (constructionBaseTotalNum * factor) / 100;
  // setCityFactorValue(cityFactorCostValue);
  const overheadAndProfit = parseFloat(
    ((constructionBaseTotalNum + cityFactorCostValue) * 0.15).toFixed(2)
  );
  console.log("index", overheadAndProfit);

  // code for total calucluations

  const calculateTotals = () => {
    const preTotal = preConstructionRef.current?.getPreConstrcutionSubSectionTotal?.() ?? 0;
    // Use base construction total (excludes City Factor)
    const constructionBaseTotal = constructionRef.current?.getBaseConstructionTotal?.() ?? 0;
    console.log("Arrr base", constructionBaseTotal)
    // const existingTotals = estimation.totals || {};
  
    const preTotalNum = typeof preTotal === "string" ? parseFloat(preTotal) : preTotal;
    const constructionBaseTotalNum = typeof constructionBaseTotal === "string"
      ? parseFloat(constructionBaseTotal)
      : constructionBaseTotal;
  
    // Check if city factor is enabled
    const isCityFactorChecked = evaluatedConstructionData?.cityFactor?.cityFactor?.isChecked ?? false;
    console.log("isCityFactorChecked",isCityFactorChecked)


    const cityFactorCostValue = (constructionBaseTotalNum * factor) / 100;
    console.log("ritik",constructionBaseTotalNum, cityFactorCostValue)
    //  Recalculate overhead only if city factor is enabled
    const overheadAndProfit = parseFloat(
      ((constructionBaseTotalNum + cityFactorCostValue) * 0.15).toFixed(7)
    );
    //  Total construction cost including cityFactor and overhead
    const totalConstructionWithExtras =
      constructionBaseTotalNum + (isCityFactorChecked ? cityFactorCostValue : 0) + overheadAndProfit;
  
    const grandTotal = preTotalNum + totalConstructionWithExtras;
  
    console.log("🔍 Totals breakdown", {
      preTotalNum,
      constructionBaseTotalNum,
      cityFactorCostValue,
      isCityFactorChecked,
      overheadAndProfit,
      totalConstructionWithExtras,
      grandTotal
    });
  
    setComputedTotals({
      // ...existingTotals,
      preConstructionTotal: preTotalNum,
  
      constructionTotal: totalConstructionWithExtras,
  
      // Final grand total
      grandTotal,
    });
  };
  


  return (
    <div>
      {isLoading ? (
        <div className="flex items-center justify-center h-screen w-screen bg-white">
          <ProgressSpinner
            style={{ width: "40px", height: "250px" }}
            strokeWidth="8"
            className="text-[#E31837]"
            animationDuration=".5s"
          />
        </div>
      ) : (
        <div className="p-6 space-y-5">
          <div>
            <Navbar
              data={data}
              onSave={handleSubmit}
              dirtyData={projectDetailsRef.current?.getChangedValues()}
            />
          </div>
          <div className="mb-0">
            <BreadCrumb model={siteName} home={recentEstimations} style={{ border: "none", boxShadow: "none" }} className="border-none shadow-none p-0"/>
          </div>

          <ProjectDetails
            ref={projectDetailsRef}
            data={estimation.projectDetails}
            dropdownsData={dropdownsData?.data}
            onChangeCallback={onChangeCallback}
          />

          <div
            className={`flex rounded-lg ${
              unlockSegments ? "" : "pointer-events-none opacity-80 select-none"
            }`}
          >
            <div className="flex flex-col w-1/2 mr-5">
              <div className="bg-blue-50 mb-5 rounded-lg">
                <PreConstruction
                  data={estimation.preConstruction}
                  ref={preConstructionRef}
                  onCheckboxToggle={(section, field, value: any) =>
                    handleCheckBoxDataChange(
                      "preConstruction",
                      section,
                      field,
                      value
                    )
                  }
                />
              </div>
              <div className="bg-green-50 rounded-lg">
                <DocumentsProvided
                  data={estimation}
                  ref={documentsProvidedSectionRef}
                />
              </div>
            </div>

            <div className="w-1/2  bg-blue-50 rounded-lg">
              <Construction
                data={estimation.construction}
                ref={constructionRef}
                overheadAndProfit={overheadAndProfit}
                cityFactorCostValue={cityFactorCostValue}
                onCheckboxToggle={(section, field, value: any) =>
                  handleCheckBoxDataChange(
                    "construction",
                    section,
                    field,
                    value
                  )
                }
              />
            </div>
          </div>

          <TotalCostEstimation data={computedTotals} />
        </div>
      )}
    </div>
  );
}

export default ProjectCostEstimatorEdit;
