import React, {
  useMemo,
  forwardRef,
  useImperativeHandle,
  useEffect,
  useState,
} from "react";
import { useForm, useStore } from "@tanstack/react-form";
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";

type CostingFieldType = {
  name: string;
  label?: string;
};

type CostingFormData = {
  label: string;
  name: string;
  fields: CostingFieldType[];
};

type CostingCardProps = {
  definition: CostingFormData;
  data: any;
  onCheckboxToggle?: (
    fieldName: string,
    value: { isChecked: boolean; value: any }
  ) => void;
  enableCheckBox?: boolean
  disabledUnlockSegments: boolean;
  onInputChange?: () => void;
};

export const CostingCard = forwardRef(function CostingCard(
  { definition, data, onCheckboxToggle, enableCheckBox, disabledUnlockSegments, onInputChange } : CostingCardProps,
  ref
) {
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
  useEffect(() => {
    const updateValues = {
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
    form.reset(updateValues);
  }, [data]);

  // Subscribe to form values for the fields array
  const fieldsState = useStore(form.store, (state) => state.values.fields);

  // Calculate total by summing checked fields only
  const subSectionTotal = () => {
    if (!fieldsState || !Array.isArray(fieldsState)) {
      // Fallback to data total or zero
      return data?.[`${definition.name}Total`] ?? "$0.00";
    }

    const total = fieldsState.reduce((sum, field) => {
      if (!field?.isChecked) return sum;

      const cleanedValue = String(field.value).replace(/[^0-9.]/g, "");
      const numericValue = parseFloat(cleanedValue);

      return sum + (isNaN(numericValue) ? 0 : numericValue);
    }, 0);

    return `$${total.toFixed(2)}`;
  };

  // Expose form data through ref (with numeric values)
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

      return transformed;
    },
    getSubSectionTotal: () => {
      const total = form.state.values.fields.reduce((sum, field) => {
        if (!field?.isChecked) return sum;
  
        const cleanedValue = String(field.value).replace(/[^0-9.]/g, "");
        const numericValue = parseFloat(cleanedValue);
  
        return sum + (isNaN(numericValue) ? 0 : numericValue);
      }, 0);
  
      return total;
    }
  }));

  return (
    <div
      style={{
        opacity: enableCheckBox ? 1 : 0.6,
        pointerEvents: enableCheckBox ? "auto" : "none",
      }}
    >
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
              readOnly
              id={definition.name}
              className="w-2/5 px-3 py-2 border border-gray-300 rounded-md bg-white text-disabled-input-text"
              value={subSectionTotal()}
            />
          </div>
        )}

        {/* Fields */}
        <div className="space-y-4">
          {definition.fields.map((field: CostingFieldType, index: number) => {
            return (
              <form.Field
                key={index}
                name={`fields[${index}]`}
                children={(fieldState) => {
                  const { isChecked, value } = fieldState.state.value ?? {
                    isChecked: false,
                    value: "",
                    isEdit: false
                  };

                  return (
                    <div className="flex items-center">
                      <div className="flex items-center gap-4 w-3/5">
                        {/* Checkbox */}
                        <Checkbox
                          checked={isChecked}
                          disabled={disabledUnlockSegments}
                          onChange={(e) => {
                            const newChecked = e.checked ?? false;

                            // Clean numeric value for storage
                            const cleanedValue =
                              typeof value === "string"
                                ? value.replace(/[^0-9.]/g, "")
                                : String(value);

                            // Store value as formatted string with $ if checked, else empty string
                            const formattedValue = newChecked
                              ? `$${cleanedValue || "0.00"}`
                              : "";

                            fieldState.handleChange({
                              isChecked: newChecked,
                              value: formattedValue,
                            });
                            onInputChange?.();
                            if (onCheckboxToggle) {
                              onCheckboxToggle(field.name, {
                                isChecked: newChecked,
                                value: isNaN(parseFloat(cleanedValue))
                                  ? 0
                                  : parseFloat(cleanedValue),
                              });
                            }
                          }}
                          className="custom-black-checkbox h-4 custom-green-checkbox border-gray-300 rounded"
                        />

                        {/* Label */}
                        <span className="text-text-black text-sm">
                          {field.label || "Unnamed Field"}
                        </span>
                      </div>

                      {/* Value Input */}
                      <InputText
                        disabled={!isChecked}
                        id={field.name}
                        className="p-inputtext-sm flex-1 px-3 py-1.5 border rounded-md  text-gray-600 w-2/5"
                        style={{
                          backgroundColor: data[field.name]?.isEdit ? "#E0F2FE" : "#FFFFFF", // cyan tint
                          borderColor: data[field.name]?.isEdit ? "#0EA5E9" : "#D1D5DB",
                          boxShadow: data[field.name]?.isEdit
                            ? "0 0 6px rgba(14,165,233,0.4)"
                            : "none",
                          transition: "all 0.25s ease-in-out",
                        }}
                        value={isChecked ? value : ""}
                        onChange={(e) => {
                          const input = e.target.value;
                          // Allow only numbers and dot
                          const numeric = input.replace(/[^0-9.]/g, "");
                          const val = numeric ? `$${numeric}` : "";
                          fieldState.handleChange({ isChecked, value: val });
                          onInputChange?.();
                        }}
                        onBlur={(e) => {
                          const cleaned = e.target.value.replace(
                            /[^0-9.]/g,
                            ""
                          );
                          const formatted = cleaned
                            ? `$${parseFloat(cleaned).toFixed(2)}`
                            : "$0.00";
                          fieldState.handleChange({
                            isChecked,
                            value: formatted,
                          });
                          onInputChange?.();
                        }}
                        placeholder="$0.00"
                      />
                    </div>
                  );
                }}
              />
            );
          })}
        </div>
      </form>

      <hr className="border-t border-dotted border-gray-200 py-6" />
    </div>
  );
});
