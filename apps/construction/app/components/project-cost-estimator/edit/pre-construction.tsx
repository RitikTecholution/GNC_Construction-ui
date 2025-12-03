import React, {
  useRef,
  forwardRef,
  useImperativeHandle,
  useEffect,
} from "react";
import { CostingCard, ProjectDetailsData } from "@libs/ui";
import { PRECONSTRUCTION_SECTION_DEFINITIONS } from "../../../utils/data/pre-construction";
import { PreConstructionData } from "@libs/services";
import { useAuthStore } from "@libs/store";

export type PreConstructionRef = {
  getAllData: () => Record<string, any>;
  getPreConstrcutionSubSectionTotal: any
};

type PreConstructionProps = {
  data: PreConstructionData;
  onCheckboxToggle: (
    sectionName: keyof PreConstructionData,
    fieldName: string,
    value: { isChecked: boolean; value: number }
  ) => void;
  evaluatedData?: PreConstructionData | null;
  disabledUnlockSegments: boolean;
   onValuesChange: any;
};


const PreConstruction = forwardRef<PreConstructionRef, PreConstructionProps>(
  ({ data, onCheckboxToggle, disabledUnlockSegments,  onValuesChange}, ref) => {
    // Store refs for each section
    const costingCardRefs = useRef<Record<string, React.RefObject<any>>>(
      Object.fromEntries(
        PRECONSTRUCTION_SECTION_DEFINITIONS.map((section) => [
          section.name,
          React.createRef(),
        ])
      )
    );

    const permission = useAuthStore((state) => state.rolePermissions);

    // Function to get all data from CostingCards
    const getAllData = () => {
      const allData = PRECONSTRUCTION_SECTION_DEFINITIONS.reduce((acc, section) => {
        const ref = costingCardRefs.current[section.name];
        if (ref?.current) {
          const formData = ref.current.getFormData();
    
          // Get actual subsection total from the CostingCard ref
          const total = ref.current.getSubSectionTotal
            ? ref.current.getSubSectionTotal()
            : 0;
    
          return {
            ...acc,
            [section.name]: {
              [`${section.name}Total`]: total,
              ...formData,
            },
          };
        }
        return acc;
      }, {} as Record<string, any>);
    
      return allData;
    };

    const getPreConstrcutionSubSectionTotal = () => {
      return PRECONSTRUCTION_SECTION_DEFINITIONS.reduce((total, section) => {
        const ref = costingCardRefs.current[section.name];
        if (ref?.current?.getSubSectionTotal) {
          const sectionTotal = ref.current.getSubSectionTotal();
          return total + (typeof sectionTotal === "number" ? sectionTotal : 0);
        }
        return total;
      }, 0);
    };

    // Expose ref to parent
    useImperativeHandle(ref, () => ({
      getAllData,
      getPreConstrcutionSubSectionTotal
    }));


    return (
      <div>
        <h2 className="p-6 text-2xl font-semibold text-gray-500  w-3/5 h-12">
          Pre-Construction
        </h2>

        {PRECONSTRUCTION_SECTION_DEFINITIONS.map((section) => (
          <CostingCard
            key={section.name}
            ref={costingCardRefs.current[section.name]}
            definition={section}
            data={data[section.name as keyof PreConstructionData]}
            onCheckboxToggle={(fieldName, value) =>{
              onCheckboxToggle(section.name as keyof PreConstructionData, fieldName, value)
              onValuesChange();
            }}
            onInputChange={onValuesChange} 
            enableCheckBox={permission.create || permission.update}
            disabledUnlockSegments={disabledUnlockSegments}

          />
        ))}
      </div>
    );
  }
);

export default PreConstruction;
