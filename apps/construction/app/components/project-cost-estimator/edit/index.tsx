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
        return {
          ...prev,
          [sectionName]: {
            ...(prev[sectionName] || {}),
            [fieldName]: value,
          },
        };
      });
    } else if (section === "preConstruction") {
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
        data = {
          estimationNumber: projectDetailsData.estimationNumber,
          projectDetails: projectDetailsData,
          preConstruction: preConstructionRef.current?.getAllData(),
          construction: constructionRef.current?.getAllData(),
          documentsProvided:documentsProvidedSectionRef.current?.getAllData().documentsProvided,
          constructionCostInclusions: documentsProvidedSectionRef.current?.getAllData().constructionCostInclusions,
          totals: estimation.totals,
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

  // code for total calucluations
  const calculateTotals = () => {
    const preTotal = preConstructionRef.current?.getPreConstrcutionSubSectionTotal?.() ?? 0;
    const constructionTotal = constructionRef.current?.getConstrcutionSubSectionTotal?.() ?? 0;
  
    const existingTotals = estimation.totals || {};
  
    const preTotalNum = typeof preTotal === "string" ? parseFloat(preTotal) : preTotal;
    const constructionTotalNum = typeof constructionTotal === "string"
        ? parseFloat(constructionTotal)
        : constructionTotal;
  
    const grandTotal = preTotalNum + constructionTotalNum;
  
    setComputedTotals({
      ...existingTotals, // Spread first
      preConstructionTotal: preTotalNum, // Override after
      constructionTotal: constructionTotalNum,
      grandTotal,
    });
  };
  
  useEffect(() => {
    if (estimation && estimation.preConstruction && estimation.construction) {
      calculateTotals();
    }
  }, [estimation]);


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
