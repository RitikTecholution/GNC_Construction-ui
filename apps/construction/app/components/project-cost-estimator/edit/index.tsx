import React, { useEffect, useState, useRef, useCallback, useMemo } from "react";
import Construction, { ConstructionRef } from "./construction";
import DocumentsProvided, { DocumentsProvidedRef } from "./documents-provided";
import Navbar from "../../common/navbar";
import PreConstruction, { PreConstructionRef } from "./pre-construction";
import ProjectDetails, { ProjectDetailsRef } from "./project-details";
import TotalCostEstimation from "./total-cost-estimation";
import { sendSaveStatusMessage, sendSaveErrorMessage } from "../../../utils/saveStatusMessages";
import {
  ConstructionData,
  Estimation,
  PreConstructionData,
} from "@libs/services";
import { ProgressSpinner } from "primereact/progressspinner";
import { BLANK_TEMPLATE } from "../../../utils/data/blank-estimation";
import { useApi } from "./api";
import { replaceEmptyStringWithNull, useDebouncedCallback } from "@libs/utils";
import { BreadCrumb } from 'primereact/breadcrumb';
import { useNavigate, useLocation, useSearchParams, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { Dialog } from "primereact/dialog";
import { useQueryClient } from "@tanstack/react-query";


function deepEqual(a: any, b: any): boolean {
  if (a === b) return true;
  if (
    typeof a !== "object" ||
    typeof b !== "object" ||
    a === null ||
    b === null
  )
    return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    return a.every((item, index) => deepEqual(item, b[index]));
  }
  const akeys = Object.keys(a);
  const bkeys = Object.keys(b);
  if (akeys.length !== bkeys.length) return false;
  return akeys.every((key) => deepEqual(a[key], b[key]));
}

function deepEqualWithTolerance(a: any, b: any, tolerance = 0.01): boolean {
  if (typeof a === "number" && typeof b === "number") {
    return Math.abs(a - b) < tolerance;
  }
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (typeof a !== "object" || a === null || b === null) return false;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  return keysA.every(key => deepEqualWithTolerance(a[key], b[key], tolerance));
}



function ProjectCostEstimatorEdit() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const [estimation, setEstimation] = useState(BLANK_TEMPLATE);
  const [unlockSegments, setUnlockSegments] = useState(false);
  const [originalEstimation, setOriginalEstimation] = useState(BLANK_TEMPLATE);

  const [cityFactorValue, setCityFactorValue] = useState(0);
  
  // State to track isEdited parameter changes for re-rendering
  const [isEditedParam, setIsEditedParam] = useState<string | null>(null);
  const [iterationParam, setIterationParam] = useState<string | null>(null);
  const [renderKey, setRenderKey] = useState(0);

  const [evaluatedPreConstructionData, setPreConstructionEvaluatedData] =
    useState<PreConstructionData>({} as PreConstructionData);
  const [evaluatedConstructionData, setConstructionEvaluatedData] =
    useState<any>({});

  const [calculationTrigger, setCalculationTrigger] = useState(0); // <-- calculate the total on user input/edit

  // unsaved changes dialog popup
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);

  // refs for all components
  const projectDetailsRef = useRef<ProjectDetailsRef>(null);
  const preConstructionRef = useRef<PreConstructionRef>(null);
  const constructionRef = useRef<ConstructionRef>(null);
  const documentsProvidedSectionRef = useRef<DocumentsProvidedRef>(null);

  // for totals
  const [computedTotals, setComputedTotals] = useState({
    preConstructionTotal: 0,
    constructionTotal: 0,
    totalProjectCostEstimation: 0,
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
  refetch,
} = useApi(setEstimation, resetConstrutionAndPreConstructionData);

  const handleCheckBoxDataChange = (
    section: "preConstruction" | "construction",
    sectionName: keyof PreConstructionData | keyof ConstructionData,
    fieldName: string,
    value: { isChecked: boolean; value: number }
  ) => {
     setEstimation((prev) => {
      return {
        ...prev,
        preConstruction: preConstructionRef.current?.getAllData(),
        construction: constructionRef.current?.getAllData(),
        ...documentsProvidedSectionRef.current?.getAllData(),
      } as Estimation;
    });
    if (section === "construction") {
      setConstructionEvaluatedData((prev: any) => {
        const newData = { ...prev };
        if (sectionName === "cityFactor") {
          // Directly set cityFactor field (not nested inside another cityFactor)
          newData.cityFactor = {
            isChecked: value.isChecked,
            value: value.value
          };
        } else {
          newData.cityFactor = {
            ...estimation.construction.cityFactor as any
          };
          newData[sectionName] = {
            ...(prev[sectionName] || {}),
            [fieldName]: value,
          };
        }
         return newData;
      });
    } else if (section === "preConstruction") {
      setPreConstructionEvaluatedData((prev: any) => {
        const newData = {
          ...prev,
          [sectionName]: {
            ...(prev[sectionName as keyof PreConstructionData] || {}),
            [fieldName]: value,
          },
        };
        return newData;
      });
    }
  };

  const savedOverheadAndProfitRef = useRef<any>(null);
  const isValidOverhead = (value: any) => {
    return value !== null && value !== undefined && (
      typeof value === 'number' || (typeof value === 'object' && Object.keys(value).length > 0)
    );
  };

  const onChangeCallback = () => {
    if (unlockSegments) {
      let overheadAndProfit = estimation.construction.overheadAndProfit;
      if (isValidOverhead(overheadAndProfit)) {
        savedOverheadAndProfitRef.current = overheadAndProfit;
      }
      if (!isValidOverhead(overheadAndProfit)) {
        overheadAndProfit = savedOverheadAndProfitRef.current;
      }
      setPreConstructionEvaluatedData(estimation.preConstruction);
      setConstructionEvaluatedData({
        ...estimation.construction,
        overheadAndProfit,
      });
    }
  };

  // const params = new URLSearchParams(window.location.search);
  const search = params.get("search") || "";
  const searchField = params.get("searchField") || "";
  const page = parseInt(params.get("page") || "0", 10);
  const queryString = `?search=${encodeURIComponent(search)}&searchField=${encodeURIComponent(searchField)}&page=${page}`;

  // compare unsaved changes starts
  
  const getCurrentFormData = (): Estimation => {
    return {
      ...structuredClone(estimation),
      projectDetails: projectDetailsRef.current?.getFormData() as any,
      preConstruction:
        preConstructionRef?.current?.getAllData?.() as PreConstructionData,
      construction:
        constructionRef?.current?.getAllData?.() as ConstructionData,
      documentsProvided: documentsProvidedSectionRef?.current?.getAllData()
        .documentsProvided as any,
      constructionCostInclusions:
        documentsProvidedSectionRef?.current?.getAllData()
          .constructionCostInclusions as any,
    };
  };

  const dataWithOutTotals = (data:any)=>{
    return Object.keys(data).reduce((acc,next)=>{
      const temp = {...data[next as keyof PreConstructionData]}
      delete temp[next+'Total'];
      acc[next] = temp
      return acc;
    },{} as any)
  }

  const normalizeCheckedValues = (obj: any): any =>
    Array.isArray(obj)
      ? obj.map(normalizeCheckedValues)
      : obj && typeof obj === "object"
      ? "isChecked" in obj && "value" in obj
        ? {
            isChecked: obj.isChecked,
            value: obj.isChecked
              ? typeof obj.value === "number"
                ? Number(obj.value.toFixed(2)) // round to 2 decimals
                : obj.value
              : undefined,
          }
        : Object.fromEntries(
            Object.entries(obj).map(([k, v]) => [k, normalizeCheckedValues(v)])
          )
      : obj;

      const normalizeNumbers = (obj: any, decimals = 2): any => {
        if (Array.isArray(obj)) {
          return obj.map(v => normalizeNumbers(v, decimals));
        }
        if (obj && typeof obj === "object") {
          return Object.fromEntries(
            Object.entries(obj).map(([k, v]) => [k, normalizeNumbers(v, decimals)])
          );
        }
        if (typeof obj === "number") {
          return Number(obj.toFixed(decimals));
        }
        return obj;
      };
      
  
          
  const checkForUnsavedChanges = () => {
    // const queryClient = useQueryClient();
    // const { id } = useParams();
    // if(id){
    //  queryClient.refetchQueries({  queryKey: ["estimation", id] });
    // }
    const currentFormData = getCurrentFormData();

    const {
      categoryCode,
      city,
      country,
      duration,
      estimationNumber,
      exitLights,
      factor,
      footage,
      length,
      locationCode,
      projectManagerInitials,
      siteName,
      siteNumber,
      spaceConditionCode,
      stateCode,
      width,
    } = originalEstimation!.projectDetails;

    console.log(
      "orinal",
      // JSON.stringify(dataWithOutTotals(originalEstimation.construction)),
      JSON.stringify(dataWithOutTotals(originalEstimation.preConstruction)),
      // JSON.stringify(dataWithOutTotals(originalEstimation.construction)),

    );

    console.log(
      "current",
      // JSON.stringify(dataWithOutTotals({...currentFormData.construction, cityFactor:(currentFormData.construction.cityFactor as any).cityFactor}))
      JSON.stringify(dataWithOutTotals(currentFormData.preConstruction)),
      // JSON.stringify(dataWithOutTotals(currentFormData.construction)),
    );

    console.log(
      "original projectdetails",
      JSON.stringify({
        categoryCode,
        city,
        country,
        duration,
        estimationNumber,
        exitLights,
        factor,
        footage,
        length,
        locationCode,
        projectManagerInitials,
        siteName,
        siteNumber,
        spaceConditionCode,
        stateCode,
        width,
      }, null)
    );
    
    console.log(
      "current projectdetails",
      JSON.stringify({
        ...currentFormData.projectDetails,
        siteNumber: currentFormData.projectDetails.siteNumber || "",
      }, null)
    );

    const normalize = (val: any) => (val == null ? "" : String(val));

    const normalizeObject = (obj: Record<string, any>) =>
      Object.fromEntries(
        Object.entries(obj).map(([k, v]) => [k, normalize(v)])
      );

    const projectDetailsChanged = !deepEqual(
      normalizeObject(currentFormData.projectDetails),
      normalizeObject({
        categoryCode,
        city,
        country,
        duration,
        estimationNumber,
        exitLights,
        factor,
        footage,
        length,
        locationCode,
        projectManagerInitials,
        siteName,
        siteNumber,
        spaceConditionCode,
        stateCode,
        width,
      })
    );

    
    // const preConstructionChanged = !deepEqual(
    //   dataWithOutTotals(currentFormData.preConstruction),
    //   dataWithOutTotals(originalEstimation!.preConstruction)
    // );
    const preConstructionChanged = !deepEqual(
      normalizeCheckedValues(currentFormData.preConstruction),
      normalizeCheckedValues(originalEstimation!.preConstruction)
    );

    const constructionChanged = !deepEqual(
      dataWithOutTotals({...currentFormData.construction, cityFactor:(currentFormData.construction.cityFactor as any).cityFactor}),
      dataWithOutTotals({...originalEstimation!.construction, cityFactor:(currentFormData.construction.cityFactor as any).cityFactor})
    );
    

    const documentsChanged = !deepEqual(
      currentFormData.documentsProvided,
      originalEstimation!.documentsProvided
    );

    const constructionCostInclusionsChanged = !deepEqual(
      currentFormData.constructionCostInclusions,
      {...originalEstimation!.constructionCostInclusions, comments: originalEstimation.constructionCostInclusions.comments || ""}
    );

    console.log("Change detection:", {
      projectDetailsChanged,
      preConstructionChanged,
      constructionChanged,
      documentsChanged,
      constructionCostInclusionsChanged,
    });

    return (
      projectDetailsChanged ||
      (unlockSegments &&
        (
          preConstructionChanged ||
          constructionChanged ||
          documentsChanged ||
          constructionCostInclusionsChanged
        ))
    );
  };

  // Build breadcrumb items
  const recentEstimations = {
    label: "Recent Estimations",
    command: () => {
      if (checkForUnsavedChanges()) {
        setPendingNavigation(`/recent-estimations${queryString}`);
        setShowUnsavedDialog(true);
        return;
      }
      navigate(`/recent-estimations${queryString}`);
    }
    
  };

  const siteName = [
    {
      label: (
        <span style={{ color: "#334155", fontWeight: "bold" }}>
          {data?.data?.projectDetails?.siteName || "New Estimation"}
        </span>
      ),
    },
  ] as any[];

  useEffect(() => {
    if (
      Object.keys(evaluatedPreConstructionData).length ||
      Object.keys(evaluatedConstructionData).length
    ) {
      debouncedMutate();
    }
  }, [evaluatedPreConstructionData, evaluatedConstructionData]);

  // Trigger total calculation whenever relevant data changes
  useEffect(() => {
    if (estimation && estimation.preConstruction && estimation.construction) {
      calculateTotals();
    }
  }, [estimation, evaluatedConstructionData, evaluatedPreConstructionData, calculationTrigger]);

   // Function to be called by child components when their values change
   const handleValuesChange = () => {
    setCalculationTrigger(prev => prev + 1); // Increment to trigger a re-render
  };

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
      
      // Send loading message when save operation starts
      // sendSaveLoadingMessage(
      //   projectDetailsData?.estimationNumber || "Project Estimation",
      //   "Project Cost Estimation"
      // );
    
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
            // console.log("constructionData.cityFactor", constructionData.cityFactor)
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
    
      // console.log("update");
      updateMutation.mutate(replaceEmptyStringWithNull(data));
    } else {
      // Send loading message when creating new project
      // sendSaveLoadingMessage(
      //   projectDetailsData?.estimationNumber || "New Project Estimation",
      //   "Project Cost Estimation"
      // );
      
      console.log("create");
      createMutation.mutate(projectDetailsRef.current?.getChangedValues());
    }
  };

  useEffect(() => {
    if (data && data.data) {
      setEstimation(structuredClone(data.data) as Estimation);
      setOriginalEstimation(structuredClone(data.data) as Estimation);
      setUnlockSegments(data.data.unlockSegments);
    }
  }, [data]);

  useEffect(() => {
    const currentIsEdited = searchParams.get('isEdit');
    const currentIteration = searchParams.get('iteration');

    if (currentIsEdited !== isEditedParam || currentIteration !== iterationParam) {
      console.log('URL parameters changed:', { 
        isEdit: { previous: isEditedParam, current: currentIsEdited },
        iteration: { previous: iterationParam, current: currentIteration }
      });
      
      // Update the tracked parameters
      setIsEditedParam(currentIsEdited);
      setIterationParam(currentIteration);
      
      // Force re-render by incrementing render key
      setRenderKey(prev => prev + 1);
      
      // Optional: Reset form data or perform other actions when parameters change
      if (currentIsEdited || currentIteration) {
        console.log('UI re-rendering due to parameter change');
        
        // Call useApi again by triggering refetch
        console.log('Refetching data from API...');
        refetch().then((result) => {
          if (currentIsEdited) {
            toast.success("AI Edited data fetched successfully");
          } else if (currentIteration) {
            toast.success("Iteration data fetched successfully");
          }
        }).catch((error) => {
          if (currentIsEdited) {
            toast.error("Failed to fetch AI Edited data");
          } else if (currentIteration) {
            toast.error("Failed to fetch iteration data");
          }
          console.error('Error refetching data:', error);
        });
        
        // Additional logic when parameters are present:
        // - Reset construction and pre-construction data
        resetConstrutionAndPreConstructionData();
        
        // - Reset computed totals
        setComputedTotals({
          preConstructionTotal: 0,
          constructionTotal: 0,
          totalProjectCostEstimation: 0,
        });
      }
    }
  }, [searchParams, isEditedParam, iterationParam, refetch]);

  // Helper function to programmatically trigger the isEdit parameter change
  // This can be used for testing or called from other components
  const triggerIsEditChange = useCallback((value = 'true') => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set('isEdit', value);
    navigate(`${location.pathname}?${newSearchParams.toString()}`, { replace: true });
  }, [searchParams, navigate, location.pathname]);

  // Helper function to programmatically trigger the iteration parameter change
  // This can be used for testing or called from other components
  const triggerIterationChange = useCallback((value = '1') => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set('iteration', value);
    navigate(`${location.pathname}?${newSearchParams.toString()}`, { replace: true });
  }, [searchParams, navigate, location.pathname]);

  // For debugging: expose helper functions to window object in development
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      (window as any).triggerIsEditChange = triggerIsEditChange;
      (window as any).triggerIterationChange = triggerIterationChange;
      console.log('Debug: triggerIsEditChange and triggerIterationChange functions available on window object');
    }
  }, [triggerIsEditChange, triggerIterationChange]);

  useEffect(() => {
    if (updateMutation.isSuccess && updateMutation.data) {
      setUnlockSegments((updateMutation.data.data as any)?.unlockSegments);
      
      // Send success message when save operation completes
      const projectDetailsData = projectDetailsRef.current?.getFormData();
      sendSaveStatusMessage(
        projectDetailsData?.estimationNumber || "Project Estimation",
        "Project Cost Estimation"
      );
    }
    
    if (updateMutation.isError) {
      // Send error message when save operation fails
      const projectDetailsData = projectDetailsRef.current?.getFormData();
      sendSaveErrorMessage(
        projectDetailsData?.estimationNumber || "Project Estimation",
        "Project Cost Estimation",
        "Failed to save project cost estimation"
      );
    }
  }, [updateMutation.isSuccess, updateMutation.data, updateMutation.isError]);

  // Handle create mutation success and error
  useEffect(() => {
    if (createMutation.isSuccess && createMutation.data) {
      // Send success message when create operation completes
      const projectDetailsData = projectDetailsRef.current?.getFormData();
      sendSaveStatusMessage(
        projectDetailsData?.estimationNumber || "New Project Estimation",
        "Project Cost Estimation"
      );
    }
    
    if (createMutation.isError) {
      // Send error message when create operation fails
      const projectDetailsData = projectDetailsRef.current?.getFormData();
      sendSaveErrorMessage(
        projectDetailsData?.estimationNumber || "New Project Estimation",
        "Project Cost Estimation",
        "Failed to create project cost estimation"
      );
    }
  }, [createMutation.isSuccess, createMutation.data, createMutation.isError]);


  // Helper function to get city factor checked state
  const getCityFactorCheckedState = useCallback(() => {
    // First check evaluated data (user changes)
    if (evaluatedConstructionData?.cityFactor?.isChecked !== undefined) {
      return evaluatedConstructionData.cityFactor.isChecked;
    }

    // Then check estimation data (loaded from API)
    if ((estimation as any)?.construction?.cityFactor?.isChecked !== undefined) {
      return (estimation as any).construction.cityFactor.isChecked;
    }

    // Default to false
    return false;
  }, [evaluatedConstructionData, estimation]);

  // code for total calucluations
  const calculateTotals = useCallback(() => {
    const preTotal = preConstructionRef.current?.getPreConstrcutionSubSectionTotal?.() ?? 0;
    const constructionBaseTotal = constructionRef.current?.getBaseConstructionTotal?.() ?? 0;
  
    const preTotalNum = typeof preTotal === "string" ? parseFloat(preTotal) : preTotal;
    const constructionBaseTotalNum = typeof constructionBaseTotal === "string"
      ? parseFloat(constructionBaseTotal)
      : constructionBaseTotal;

    // Get factor from project details
    const rawFactor = estimation.projectDetails?.factor;
    // const factor = isNaN(Number(rawFactor)) ? 0 : Number(rawFactor);

    // Check if city factor is enabled
    const isCityFactorChecked = getCityFactorCheckedState();

    // Calculate city factor cost
    const cityFactorCostValue = (constructionBaseTotalNum * factor) / 100;

    // Update city factor value state
    setCityFactorValue(cityFactorCostValue);

    // Calculate overhead and profit - always based on base + city factor (if enabled)
    const baseForOverhead = constructionBaseTotalNum + (isCityFactorChecked ? cityFactorCostValue : 0);
    const overheadAndProfit = parseFloat((baseForOverhead * 0.15).toFixed(2));

    // Total construction cost
    const totalConstructionWithExtras = constructionBaseTotalNum + 
      (isCityFactorChecked ? cityFactorCostValue : 0) + 
      overheadAndProfit;

    const totalProjectCostEstimation = preTotalNum + totalConstructionWithExtras;
    setComputedTotals({
      preConstructionTotal: preTotalNum,
      constructionTotal: totalConstructionWithExtras,
      totalProjectCostEstimation,
    });
  }, [estimation, evaluatedConstructionData, getCityFactorCheckedState]);

  // Trigger calculations when renderKey changes (after isEdited parameter change)
  useEffect(() => {
    if (renderKey > 0 && estimation && estimation.preConstruction && estimation.construction) {
      calculateTotals();
    }
  }, [renderKey, estimation, calculateTotals]);

  // city factor & overhead and profit cost calculations for passing to Construction component
  const rawFactor = estimation.projectDetails?.factor;
  const factor = isNaN(Number(rawFactor)) ? 0 : Number(rawFactor);

  const constructionBaseTotal =
    constructionRef.current?.getBaseConstructionTotal?.() ?? 0;
  const constructionBaseTotalNum =
    typeof constructionBaseTotal === "string"
      ? parseFloat(constructionBaseTotal)
      : constructionBaseTotal;

  const isCityFactorChecked = getCityFactorCheckedState();
  const calculatedCityFactorValue = (constructionBaseTotalNum * factor) / 100;
  const baseForOverhead =
    constructionBaseTotalNum +
    (isCityFactorChecked ? calculatedCityFactorValue : 0);
  const overheadAndProfit = parseFloat((baseForOverhead * 0.15).toFixed(2));

  // make the form empty or clear the form 
  useEffect(() => {
    if (location.pathname === "/create") {
      setEstimation(BLANK_TEMPLATE);
      setOriginalEstimation(BLANK_TEMPLATE);
      resetConstrutionAndPreConstructionData();
      setComputedTotals({
        preConstructionTotal: 0,
        constructionTotal: 0,
        totalProjectCostEstimation: 0,
      });
      setTimeout(() => setUnlockSegments(false),0);
      setRenderKey(prev => prev + 1); // added this force re-render to clear the dirty fields in yellow section
    }
  }, [location.pathname]);


  return (
    <div key={renderKey}>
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
              checkForUnsavedChanges = {checkForUnsavedChanges}

            />
          </div>
          <div className="mb-0">
            <BreadCrumb
              model={siteName}
              home={recentEstimations}
              style={{ border: "none", boxShadow: "none" }}
              className="border-none shadow-none p-0"
            />
          </div>

          <ProjectDetails
            ref={projectDetailsRef}
            data={estimation.projectDetails}
            dropdownsData={dropdownsData?.data}
            onChangeCallback={onChangeCallback}
          />

            <div
              className="flex rounded-lg"
                
            >
            <div className="flex flex-col w-1/2 mr-5">
              <div className="bg-[#BAD3F5] mb-5 rounded-lg">
                <PreConstruction
                  data={estimation.preConstruction}
                  ref={preConstructionRef}
                  disabledUnlockSegments={!unlockSegments}
                  onValuesChange={handleValuesChange}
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
              <div className="bg-[#BEEDCE] rounded-lg">
                <DocumentsProvided
                  data={estimation}
                  ref={documentsProvidedSectionRef}
                  disabledUnlockSegments={!unlockSegments}
                />
              </div>
            </div>

            <div className="w-1/2  bg-[#BAD3F5] rounded-lg">
              <Construction
                data={estimation.construction}
                ref={constructionRef}
                overheadAndProfit={overheadAndProfit}
                cityFactorCostValue={calculatedCityFactorValue}
                disabledUnlockSegments={!unlockSegments}
                onValuesChange={handleValuesChange}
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

      {/* unsaved changes dialog popup  */}
      <Dialog
        header="Unsaved Changes"
        visible={showUnsavedDialog}
        style={{ width: "30vw" }}
        onHide={() => setShowUnsavedDialog(false)}
        footer={
          <div className="flex justify-end gap-2">
            <button
              className="p-button p-component p-button-text"
              onClick={() => setShowUnsavedDialog(false)}
            >
              Cancel
            </button>
            <button
              className="p-button p-component p-button-danger"
              onClick={() => {
                setShowUnsavedDialog(false);
                if (pendingNavigation) {
                  navigate(pendingNavigation);
                  setPendingNavigation(null);
                }
              }}
            >
              Discard Changes & Proceed
            </button>
          </div>
        }
      >
        <p>
          There are unsaved changes. Are you sure you want to leave this page?
        </p>
      </Dialog>
    </div>
  );
}

export default ProjectCostEstimatorEdit;
