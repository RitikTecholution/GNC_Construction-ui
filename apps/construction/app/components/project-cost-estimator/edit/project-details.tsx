import React, {
  useImperativeHandle,
  useRef,
  forwardRef,
} from "react";
import { DynamicForm } from "@libs/ui";
import { PROJECT_DETAILS_DEFINITION } from "../../../utils/data/project-details";
import { ProjectDetailsData } from "@libs/services";

export type ProjectDetailsRef = {
  getFormData: () => any;
};

type ProjectDetailsProps = {
  data: ProjectDetailsData;
};

const ProjectDetails = forwardRef<ProjectDetailsRef, ProjectDetailsProps>(
  ({ data }, ref) => {
    const formRef = useRef<any>(null);

    useImperativeHandle(ref, () => ({
      getFormData: () => {
        if (formRef.current) {
          return formRef.current.getFormData();
        }
        return null;
      },
    }));

    return (
      <div className="bg-white rounded-md p-4">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Project Details
        </h2>

        <DynamicForm
          ref={formRef}
          data={data}
          fields={PROJECT_DETAILS_DEFINITION}
          onSubmit={(formData) => {
            console.log("Form submitted:", formData);
          }}
        />
      </div>
    );
  }
);

export default ProjectDetails;
