import React, {
  useRef,
  forwardRef,
  useImperativeHandle,
  useCallback,
  useState,
  useEffect,
} from "react";
import { CostingCard, ProjectDetailsData } from "@libs/ui";
import {
  CONSTRUCTION_SECTION_DEFINITIONS,
  OVERHEAD_PROFIT_SECTION_DEFINITION,
} from "../../../utils/data/construction";
import { InputText } from "primereact/inputtext";
import { ConstructionData, PreConstructionData } from "@libs/services";

export type ConstructionRef = {
  getAllData: () => Record<string, any>;
  getConstrcutionSubSectionTotal: any
};

type ConstructionProps = {
  data: Record<string, any>;
  onCheckboxToggle: (
    sectionName: keyof ConstructionData,
    fieldName: string,
    value: { isChecked: boolean; value: number }
  ) => void;
  evaluatedData?: PreConstructionData | null;
};

const Construction = forwardRef<ConstructionRef, ConstructionProps>(
  ({ data, onCheckboxToggle}, ref) => {
    const costingCardRefs = useRef<Record<string, React.RefObject<any>>>(
      Object.fromEntries(
        CONSTRUCTION_SECTION_DEFINITIONS.map((section) => [
          section.name,
          React.createRef(),
        ])
      )
    );

    const getAllData = () => {
      const allData = CONSTRUCTION_SECTION_DEFINITIONS.reduce(
        (acc, section) => {
          const ref = costingCardRefs.current[section.name];
          if (ref?.current) {
            return {
              ...acc,
              [section.name]: ref.current.getFormData(),
            };
          }
          return acc;
        },
        {} as Record<string, any>
      );

      return allData;
    };

    const getConstrcutionSubSectionTotal = () => {
      return CONSTRUCTION_SECTION_DEFINITIONS.reduce((total, section) => {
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
      getConstrcutionSubSectionTotal
    }));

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
            onCheckboxToggle={(fieldName, value) =>
              onCheckboxToggle(section.name as keyof PreConstructionData, fieldName, value)
            }
          />
        ))}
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
                value={data.overheadAndProfit}
              />
            </div>
          )}
        </div>
      </div>
    );
  }
);

export default Construction;
