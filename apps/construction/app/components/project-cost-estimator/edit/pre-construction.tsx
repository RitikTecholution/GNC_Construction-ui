import { CostingCard, CostingFormData } from "@libs/ui";

import { PRECONSTRUCTION_SECTION_DEFINITIONS } from "../../../utils/data/pre-construction";
import { PreConstructionData } from "@libs/services";

function PreConstruction({data}:{data:PreConstructionData}) {
  return (
    <>
    <div>
    <h2 className="p-6 text-2xl font-semibold text-gray-500 capitalize w-3/5 h-12">Pre-Construction</h2>
      {PRECONSTRUCTION_SECTION_DEFINITIONS.map((section) => (
        <CostingCard definition={section} data={data[section.name as keyof PreConstructionData]} key={section.name}/>
      ))}
    </div>
    </>
    
  );
}

export default PreConstruction;
