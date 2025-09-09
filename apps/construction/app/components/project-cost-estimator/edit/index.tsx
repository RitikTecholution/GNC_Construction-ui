import React, { useEffect, useState, useRef } from "react";
import Construction, { ConstructionRef } from "./construction";
import DocumentsProvided, { DocumentsProvidedRef } from "./documents-provided";
import Navbar from "../../common/navbar";
import PreConstruction, { PreConstructionRef } from "./pre-construction";
import ProjectDetails, { ProjectDetailsRef } from "./project-details";
import TotalCostEstimation from "./total-cost-estimation";
import { useForm } from "@tanstack/react-form";
// import { formMockData } from "../../mock-data";
import { Estimation } from "@libs/services";
import { ProgressSpinner } from "primereact/progressspinner";
import { BLANK_TEMPLATE } from "../../../utils/data/blank-estimation";
import { useLocation } from "react-router-dom";
import { useApi, useUpdateEstimation } from "./api";
import toast from "react-hot-toast";

function ProjectCostEstimatorEdit() {
  const [estimation, setEstimation] = useState(BLANK_TEMPLATE);
  const [unlockSegments, setUnlockSegments] = useState(false);
  const { data, mutation, isLoading, dropdownsData, isDropdownLoading } =
    useApi();
    const { mutate: updateEstimation, isPending } = useUpdateEstimation();

  // check /create is present in URL then disable all the blue section
  const location = useLocation();
  // refs for all components
  const projectDetailsRef = useRef<ProjectDetailsRef>(null);
  const preConstructionRef = useRef<PreConstructionRef>(null);
  const constructionRef = useRef<ConstructionRef>(null);
  const documentsProvidedSectionRef = useRef<DocumentsProvidedRef>(null);
  // const total = useRef<>
  // const constructionCostInclusions = useRef<>(null);

  const handleSubmit = (e: React.FormEvent) => {
    const projectDetailsData = projectDetailsRef.current?.getFormData();
    console.log("projectDetailsRef", projectDetailsRef.current?.getFormData());
    console.log("preconstructionRef", preConstructionRef.current?.getAllData());
    console.log("constructionRef", constructionRef.current?.getAllData());
    console.log(
      "documentsProvidedSectionRef",
      documentsProvidedSectionRef.current?.getAllData()
    );

    e.preventDefault();
    if (projectDetailsData.estimationNumber !== "") {
      const data = {
        estimationNumber: projectDetailsRef.current?.getFormData().estimationNumber,
        projectDetails: projectDetailsRef.current?.getFormData(),
        preConstruction: preConstructionRef.current?.getAllData(),
        construction: constructionRef.current?.getAllData(),
        documentsProvided: documentsProvidedSectionRef.current?.getAllData().documentsProvided,
        constructionCostInclusions: documentsProvidedSectionRef.current?.getAllData().constructionCostInclusions,
        totals: {},
        unlockSegments: unlockSegments,
      };
      updateEstimation(data);
    } else {
      mutation.mutate(projectDetailsRef.current?.getChangedValues());
    }
    // mutation.mutate(projectDetailsRef.current?.getFormData()); // pass your payload here
    // mutation.mutate(projectDetailsRef.current?.getChangedValues()); // pass your payload here
  };

  useEffect(() => {
    if (data && data.data) {
      setEstimation(data.data as Estimation);
      setUnlockSegments(data.data.unlockSegments);
    }
  }, [data]);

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

          <ProjectDetails
            ref={projectDetailsRef}
            data={estimation.projectDetails}
            dropdownsData={dropdownsData?.data}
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
              />
            </div>
          </div>

          <TotalCostEstimation data={estimation.totals} />
        </div>
      )}
    </div>
  );
}

export default ProjectCostEstimatorEdit;
