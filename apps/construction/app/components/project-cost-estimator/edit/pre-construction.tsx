import React, {
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";
import { CostingCard } from "@libs/ui";
import { PRECONSTRUCTION_SECTION_DEFINITIONS } from "../../../utils/data/pre-construction";
import { PreConstructionData } from "@libs/services";

export type PreConstructionRef = {
  getAllData: () => Record<string, any>;
};

type PreConstructionProps = {
  data: PreConstructionData;
};

const PreConstruction = forwardRef<PreConstructionRef, PreConstructionProps>(
  ({ data }, ref) => {
    // Store refs for each section
    const costingCardRefs = useRef<Record<string, React.RefObject<any>>>(
      Object.fromEntries(
        PRECONSTRUCTION_SECTION_DEFINITIONS.map((section) => [
          section.name,
          React.createRef(),
        ])
      )
    );

    // Function to get all data from CostingCards
    const getAllData = () => {
      const allData = PRECONSTRUCTION_SECTION_DEFINITIONS.reduce(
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

    // Expose methods to parent via ref
    useImperativeHandle(ref, () => ({
      getAllData,
    }));

    return (
      <div>
        <h2 className="p-6 text-2xl font-semibold text-gray-500 capitalize w-3/5 h-12">
          Pre-Construction
        </h2>

        {PRECONSTRUCTION_SECTION_DEFINITIONS.map((section) => (
          <CostingCard
            key={section.name}
            ref={costingCardRefs.current[section.name]}
            definition={section}
            data={data[section.name as keyof PreConstructionData]}
          />
        ))}

        {/* Optional test button inside component */}
        {/* <button onClick={() => console.log(getAllData())}>Get All Form Data</button> */}
      </div>
    );
  }
);

export default PreConstruction;
