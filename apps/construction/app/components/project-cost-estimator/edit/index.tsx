import React, { useEffect, useState } from "react";
import Construction from "./construction";
import DocumentsProvided from "./documents-provided";
import Navbar from "../../common/navbar";
import PreConstruction from "./pre-construction";
import ProjectDetails from "./project-details";
import TotalCostEstimation from "./total-cost-estimation";
import { useForm } from "@tanstack/react-form";
// import { formMockData } from "../../mock-data";
import { useQuery } from "@tanstack/react-query";
import { estimationService } from "../../../service.instances";
import { ApiResponse } from "libs/http/http";
import { Estimation } from "@libs/services";
import { ProgressSpinner } from 'primereact/progressspinner';
import { useParams } from "react-router-dom";
import { BLANK_TEMPLATE } from "../../../utils/data/blank-estimation";
import { useMutation } from '@tanstack/react-query';


function ProjectCostEstimatorEdit() {
  const { id } = useParams(); 
  const [estimation, setEstimation]=useState(BLANK_TEMPLATE)

  const form = useForm({
    defaultValues: {},
    onSubmit: async ({ value }) => {
      console.log("Form submitted:", value);
    },
  });

  const mutation = useMutation({
    mutationFn: estimationService.createEstimation,
    onSuccess: (data) => {
      console.log('Item created:', data);
      // Optionally refetch queries or navigate
    },
    onError: (error) => {
      console.error('Create failed:', error);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({    }); // pass your payload here
  };

  const { data, isLoading, isError, error, isFetching, refetch } = useQuery<
    ApiResponse<Estimation>
  >({
    queryKey: ["estimation", id], // Query will refetch when tableState changes
    queryFn: ({queryKey}) => {
      console.log("queryId1",queryKey[1])
      // TODO: After receiving the proper data add this queryKey[1] instead of 110011
      return estimationService.findEstimation(110011)
    },
    enabled: !!id, // calls API only if Url contains ID
    staleTime: 5 * 60 * 1000, // Data stays fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Cache for 10 minutes
    retry: 2, // Retry failed requests twice
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
  });

  const submitButtonText = "Save Changes";

  useEffect(() => {
    console.log(data)
    if(data && data.data){
      setEstimation(data.data as Estimation)
    }
    
  }, [data]);

  return (
    <div>
      {isLoading ? (
        <div className="flex items-center justify-center h-screen w-screen bg-white">
          <ProgressSpinner style={{width: '40px', height: '250px'}} strokeWidth="8" className="text-[#E31837]" animationDuration=".5s" />
        </div>
      ) : (
        <div className="p-6 space-y-5">
          <div>
            <Navbar submitButtonText={submitButtonText} form={form} data={estimation} onSave={handleSubmit}/>
          </div>

          <ProjectDetails data={estimation.projectDetails} />

          <div className="flex rounded-lg" >
            <div className="flex flex-col w-1/2 mr-5">
              <div className="bg-blue-50 mb-5 rounded-lg">
                <PreConstruction
                  data={estimation.preConstruction}
                />
              </div>
              <div className="bg-green-50 rounded-lg">
                <DocumentsProvided
                  data={estimation}
                />
              </div>
            </div>

            <div className="w-1/2  bg-blue-50 rounded-lg">
              <Construction data={estimation.construction} />
            </div>
          </div>

          <TotalCostEstimation data={estimation.totals} />
        </div>
      )}
    </div>
  );
}

export default ProjectCostEstimatorEdit;
