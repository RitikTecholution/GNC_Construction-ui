import React, {
  useRef,
  forwardRef,
  useImperativeHandle,
  useCallback,
  useState,
  useEffect,
} from "react";
import { CostingCard, CostingFormData, ProjectDetailsData } from "@libs/ui";
import {
  CONSTRUCTION_SECTION_DEFINITIONS,
  OVERHEAD_PROFIT_SECTION_DEFINITION,
} from "../../../utils/data/construction";
import { InputText } from "primereact/inputtext";
import { ConstructionData, PreConstructionData } from "@libs/services";
import { Checkbox } from "primereact/checkbox";
import { useAuthStore } from "@libs/store";

export type ConstructionRef = {
  getAllData: () => Record<string, any>;
  getConstrcutionSubSectionTotal: any;
  getBaseConstructionTotal: () => number;
};

type ConstructionProps = {
  data: Record<string, any>;
  onCheckboxToggle: (
    sectionName: keyof ConstructionData,
    fieldName: string,
    value: { isChecked: boolean; value: number }
  ) => void;
  evaluatedData?: PreConstructionData | null;
  overheadAndProfit?: any;
  cityFactorCostValue?: any;
  disabledUnlockSegments: boolean;
  onValuesChange: any;
};

//city factor
 const CITY_FACTOR_SECTION_DEFINITION: CostingFormData = {
  label: "",
  name: "cityFactor",
  fields: [
    { name: "cityFactor", label: "City Factor" },
  ],
};
const Construction = forwardRef<ConstructionRef, ConstructionProps>(
  ({ data, onCheckboxToggle, overheadAndProfit, cityFactorCostValue, disabledUnlockSegments, onValuesChange }, ref) => {
    const costingCardRefs = useRef<Record<string, React.RefObject<any>>>(
      Object.fromEntries(
        [...CONSTRUCTION_SECTION_DEFINITIONS, CITY_FACTOR_SECTION_DEFINITION].map((section) => [
          section.name,
          React.createRef(),
        ])
      )
    );
    
    const permission = useAuthStore((state) => state.rolePermissions);

    const getAllData = () => {
      const allSections = [
        ...CONSTRUCTION_SECTION_DEFINITIONS,
        CITY_FACTOR_SECTION_DEFINITION,
      ];
    
      const data = allSections.reduce((acc, section) => {
        const ref = costingCardRefs.current[section.name];
    
        if (ref?.current) {
          const formData = ref.current.getFormData?.() ?? {};
          const total = ref.current.getSubSectionTotal?.() ?? 0;
    
          acc[section.name] = {
            [`${section.name}Total`]: total,
            ...formData,
          };
        }
    
        return acc;
      }, {} as Record<string, any>);
    
      return {
        ...data,
        overheadAndProfit,
      };
    };
    
    
    const getConstrcutionSubSectionTotal = () => {
      const allSections = [...CONSTRUCTION_SECTION_DEFINITIONS, CITY_FACTOR_SECTION_DEFINITION];
    
      return allSections.reduce((total, section) => {
        const ref = costingCardRefs.current[section.name];
        // console.log("2222", ref)
        if (ref?.current?.getSubSectionTotal) {
          const sectionTotal = ref.current.getSubSectionTotal();
          return total + (typeof sectionTotal === "number" ? sectionTotal : 0);
        }
        return total;
      }, 0);
    };
    
    // Base construction total should exclude City Factor to avoid circular calculations
    const getBaseConstructionTotal = () => {
      const baseSections = [...CONSTRUCTION_SECTION_DEFINITIONS];

      return baseSections.reduce((total, section) => {
        const ref = costingCardRefs.current[section.name];
        if (ref?.current?.getSubSectionTotal) {
          const sectionTotal = ref.current.getSubSectionTotal();
          return total + (typeof sectionTotal === "number" ? sectionTotal : 0);
        }
        return total;
      }, 0);
    };
    

    useImperativeHandle(ref, () => ({
      getAllData,
      getConstrcutionSubSectionTotal,
      getBaseConstructionTotal,
    }));

    // console.log("cityFactorCostValue", cityFactorCostValue);

    return (
      <div>
        <h2 className="p-6 text-2xl font-semibold text-gray-500 capitalize w-3/5 h-12">
          Construction
        </h2>

        {CONSTRUCTION_SECTION_DEFINITIONS.map((section) => (
          <CostingCard
            key={section.name}
            ref={costingCardRefs.current[section.name]}
            definition={section}
            data={data[section.name]}
            disabledUnlockSegments={disabledUnlockSegments}
            onCheckboxToggle={(fieldName, value) =>{
              onCheckboxToggle(
                section.name as keyof ConstructionData,
                fieldName,
                value
              );
               onValuesChange();
            }} 
             onInputChange={onValuesChange}
            enableCheckBox={permission.create || permission.update}
          />
        ))}

        {/* City Factor */}
        <CostingCard
          key={CITY_FACTOR_SECTION_DEFINITION.name}
          ref={costingCardRefs.current[CITY_FACTOR_SECTION_DEFINITION.name]}
          definition={CITY_FACTOR_SECTION_DEFINITION}
          disabledUnlockSegments={disabledUnlockSegments}
          data={{
            cityFactor: {
              isChecked: data?.cityFactor?.isChecked || false,
              value:  cityFactorCostValue || 0,
            },
          }}
          onCheckboxToggle={(fieldName, cityFactorValue) =>{
            onCheckboxToggle(
              "cityFactor" as keyof ConstructionData,
              fieldName,
              cityFactorValue
            );
            onValuesChange(); // trigger on checkbox change
          }}
         enableCheckBox={permission.create || permission.update}

        />

        <div className="w-full p-6">
          {OVERHEAD_PROFIT_SECTION_DEFINITION.label && (
            <div className="flex py-5">
              <h2 className="text-2xl font-bold capitalize w-3/5 text-form-sub-heading-black">
                {OVERHEAD_PROFIT_SECTION_DEFINITION.label}
              </h2>
              <InputText
                disabled
                id={OVERHEAD_PROFIT_SECTION_DEFINITION.name}
                className="w-2/5 px-3 py-2 border border-gray-300 rounded-md bg-white text-disabled-input-text"
                value={overheadAndProfit}
              />
            </div>
          )}
        </div>
      </div>
    );
  }
);

export default Construction;
