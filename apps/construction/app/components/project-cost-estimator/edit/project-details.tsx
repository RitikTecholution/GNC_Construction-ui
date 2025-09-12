import React, {
  useImperativeHandle,
  useRef,
  forwardRef,
} from "react";
import { DynamicForm } from "@libs/ui";
import {
  PROJECT_DETAILS_DEFINITION,
  injectDropdownOptions,
} from "../../../utils/data/project-details";
import { ProjectDetailsData } from "@libs/services";

export type ProjectDetailsRef = {
  getFormData: () => any;
  getDirtyFields: () => any;
  getChangedValues: () => any;
};

type ProjectDetailsProps = {
  data: ProjectDetailsData;
  dropdownsData: any;
};

const ProjectDetails = forwardRef<ProjectDetailsRef, ProjectDetailsProps>(
  ({ data, dropdownsData }, ref) => {
    const formRef = useRef<any>(null);
    useImperativeHandle(ref, () => ({
      getFormData: () => formRef.current?.getFormData() ?? null,
      getDirtyFields: () => formRef.current?.getDirtyFields() ?? null,
      getChangedValues: () => formRef.current?.getChangedValues() ?? null,
    }));

    // Don't call injectDropdownOptions unless dropdownsData is defined
    if (!dropdownsData) {
      return <div>Loading dropdowns...</div>;
    }

    const formFields = injectDropdownOptions(PROJECT_DETAILS_DEFINITION, dropdownsData,  data);

    return (
      <div className="bg-white rounded-md p-4">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Project Details
        </h2>

        <DynamicForm
          ref={formRef}
          data={data}
          dropdownsData={dropdownsData}
          fields={formFields}
          onSubmit={(formData) => {
            console.log("Form submitted:", formData);
          }}
        />
      </div>
    );
  }
);

export default ProjectDetails;
