import { DynamicForm, FormFieldConfig } from "@libs/ui";
import { PROJECT_DETAILS_DEFINITION } from "../../../utils/data/project-details";
import { ProjectDetailsData } from "@libs/services";


function ProjectDetails({data}:{data:ProjectDetailsData}) {
  return (
    <div className="bg-white rounded-md">
      <DynamicForm data={data}fields={PROJECT_DETAILS_DEFINITION} onSubmit={(data) => console.log("Form submitted1", getData)} getData={getData}></DynamicForm>
    </div>
  );
}

const getData = (data:any)=>{
  console.log("parent", data)
}

export default ProjectDetails;
