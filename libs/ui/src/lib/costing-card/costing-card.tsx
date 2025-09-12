import React, {
  useMemo,
  forwardRef,
  useImperativeHandle,
  useRef,
  useEffect,
} from "react";
import { useForm, useStore } from "@tanstack/react-form";
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";
import { useLocation } from "react-router-dom";
import { CostingFormData, CostingFieldType } from "../types";

export const CostingCard = forwardRef(function CostingCard(
  {
    definition,
    data,
  }: {
    definition: CostingFormData;
    data: any;
  },
  ref
) {
  const location = useLocation();
  const hasIdInUrl = useMemo(() => {
    const segments = location.pathname.split("/");
    return segments.includes("edit") && segments.some((s) => /^\d+$/.test(s));
  }, [location]);

  const defaultValues = {
    label: definition.label,
    name: definition.name,
    fields: definition.fields.map((field) => {
      const fieldData = data[field.name]?.value;
      const value =
        fieldData !== undefined && !isNaN(Number(fieldData))
          ? `$${parseFloat(fieldData).toFixed(2)}`
          : "$0.00";

      return {
        isChecked: data[field.name]?.isChecked ?? false,
        value,
      };
    }),
  };

  const form = useForm({
    defaultValues,
    onSubmit: async ({ value }) => {
      console.log("Submitted:", value);
    },
  });

  const fieldsState = useStore(form.store, (state) => state.values.fields);

  const subSectionTotal = useMemo(() => {
    if (!fieldsState || !Array.isArray(fieldsState) || hasIdInUrl) {
      return data[`${definition.name}Total`] ?? "$0.00";
    }

    const total = fieldsState.reduce((sum, field) => {
      if (!field.isChecked) return sum;

      const cleanedValue = String(field.value).replace(/[^0-9.]/g, "");
      const numericValue = parseFloat(cleanedValue);

      return sum + (isNaN(numericValue) ? 0 : numericValue);
    }, 0);

    return `$${total.toFixed(2)}`;
  }, [fieldsState, hasIdInUrl, data, definition.name]);

  // Expose data through ref
  useImperativeHandle(ref, () => ({
    getFormData: () => {
      const formValues = form.state.values.fields;
      const transformed = definition.fields.reduce((acc, field, idx) => {
        const valueObj = formValues[idx];
        const numericValue = parseFloat(
          String(valueObj.value).replace(/[^0-9.]/g, "")
        );

        acc[field.name] = {
          isChecked: valueObj.isChecked,
          value: isNaN(numericValue) ? 0 : numericValue,
        };
        return acc;
      }, {} as Record<string, { isChecked: boolean; value: number }>);

      // transformed[`${definition.name}Total`] = parseFloat(
      //   String(subSectionTotal).replace(/[^0-9.]/g, "")
      // );

      return transformed;
    },
  }));

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="w-full p-6"
      >
        {/* Section Title & Total */}
        {definition.label && (
          <div className="flex py-5">
          <h2 className="text-2xl font-bold capitalize w-3/5 text-form-sub-heading-black">
            {definition.label}
          </h2>
          <InputText
            disabled
            id={definition.name}
            className="w-2/5 px-3 py-2 border border-gray-300 rounded-md bg-white text-disabled-input-text"
            value={
              typeof subSectionTotal === "number"
                ? `$${subSectionTotal.toFixed(2)}`
                : subSectionTotal?.toString().startsWith("$")
                ? subSectionTotal
                : `$${subSectionTotal || "0.00"}`
            }
          />
        </div>
        
        )}

        {/* Fields */}
        <div className="space-y-4">
          {definition.fields.map((field: CostingFieldType, index: number) => (
            <form.Field
              key={index}
              name={`fields[${index}]`}
              children={(fieldState) => {
                const { isChecked, value } = fieldState.state.value ?? {
                  isChecked: false,
                  value: "",
                };

                return (
                  <div className="flex items-center">
                    <div className="flex items-center gap-4 w-3/5">
                      <Checkbox
                        inputId={field.name}
                        checked={isChecked}
                        onChange={(e) =>
                          fieldState.handleChange({
                            isChecked: e.checked ?? false,
                            value,
                          })
                        }
                        className="h-4 custom-green-checkbox border-gray-300 rounded"
                      />
                      <span className="text-text-black text-sm">
                        {field.label || "Unnamed Field"}
                      </span>
                    </div>

                    <InputText
                      disabled={!isChecked}
                      id={field.name}
                      className="p-inputtext-sm flex-1 px-3 py-1.5 border border-gray-300 rounded-md bg-white text-gray-600 w-2/5"
                      value={isChecked ? value : ""}
                      onChange={(e) => {
                        const input = e.target.value;
                        const numeric = input.replace(/[^0-9.]/g, "");
                        const val = numeric ? `$${numeric}` : "";
                        fieldState.handleChange({ isChecked, value: val });
                      }}
                      onBlur={(e) => {
                        const cleaned = e.target.value.replace(/[^0-9.]/g, "");
                        const formatted = cleaned
                          ? `$${parseFloat(cleaned).toFixed(2)}`
                          : "$0.00";
                        fieldState.handleChange({ isChecked, value: formatted });
                      }}
                      placeholder="$0.00"
                    />
                  </div>
                );
              }}
            />
          ))}
        </div>
      </form>

      <hr className="border-t border-dotted border-gray-200 py-6" />
    </>
  );
});
