import React, { forwardRef, useImperativeHandle } from "react";
import { useForm } from "@tanstack/react-form";
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";
import { InputTextarea } from "primereact/inputtextarea";

// Types
export type CommentsFieldType = {
  name: string;
  label: string;
};

export type CommentsFormData = {
  name: string;
  label: string;
  fields: CommentsFieldType[];
};

type ResponseData = {
  comments?: string;
  [key: string]: any;
};

export const CommentsCard = forwardRef(function CommentsCard(
  {
    definition,
    data,
    enableCommentBox,
    disabledUnlockSegments
  }: {
    definition: CommentsFormData;
    data: ResponseData;
    enableCommentBox: any;
    disabledUnlockSegments:boolean
  },
  ref
) {
  // Prepare default values for form fields
  const defaultFieldValues = definition.fields.map((field) => ({
    name: field.name,
    isChecked: data[field.name]?.isChecked ?? false,
    comment: data[field.name]?.comment ?? "",
  }));

  // Initialize form with @tanstack/react-form
  const form = useForm({
    defaultValues: {
      fields: defaultFieldValues,
      comments: data.comments ?? "",
    },
    onSubmit: () => {},
  });

  // Expose getFormData() method via ref
  useImperativeHandle(ref, () => ({
    getFormData: () => {
      const formValues = form.state.values.fields;
      const transformed = definition.fields.reduce((acc, field, idx) => {
        const valueObj = formValues[idx];
        
        acc[field.name] = {
          isChecked: valueObj.isChecked,
          ...(valueObj.comment&& {comment: valueObj.comment || ""})
        };
        return {...acc, comments: form.state.values.comments,};
      }, {} as Record<string, { isChecked: boolean; comment: string } | string>);

      return transformed;
    },
  }));

  return (
    <form
      className="w-full p-6"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      {/* Title */}
      <div className="flex justify-between items-center py-5">
        <h2 className="text-2xl font-semibold text-gray-500 capitalize">
          {definition.label}
        </h2>
        <span className="text-gray-600 text-sm">Comments</span>
      </div>

      {/* Checkbox + Comment Fields */}
      <div
        className="space-y-4"
        style={{
          opacity: enableCommentBox ? 1 : 0.6,
          pointerEvents: enableCommentBox ? "auto" : "none",
        }}
      >
        {definition.fields.map((field, index) => (
          <div className="flex items-center gap-4" key={field.name}>
            {/* Checkbox */}
            <form.Field
              name={`fields[${index}].isChecked`}
              children={(checkboxField) => (
                <div className="flex items-center gap-2 w-3/5">
                  <Checkbox
                    inputId={`checkbox-${field.name}`}
                    checked={checkboxField.state.value}
                    disabled={disabledUnlockSegments}
                    onChange={(e) =>
                      checkboxField.handleChange(e.checked ?? false)
                    }
                    className="custom-black-checkbox h-4 text-blue-600 border-gray-300 rounded"
                  />
                  <label
                    htmlFor={`checkbox-${field.name}`}
                    className="text-gray-700 text-sm"
                  >
                    {field.label}
                  </label>
                </div>
              )}
            />

            {/* Comment Input */}
            <form.Field
              name={`fields[${index}].comment`}
              children={(commentField) => {
                // const isDisabled = !form.getFieldValue(
                //   `fields[${index}].isChecked`
                // );
                return (
                  <InputText
                    id={`comment-${field.name}`}
                    className="p-inputtext-sm px-3 py-1.5 border border-gray-300 rounded-md bg-white text-gray-600 w-3/4"
                    value={commentField.state.value}
                    onChange={(e) => commentField.handleChange(e.target.value)}
                    disabled={disabledUnlockSegments}
                  />
                );
              }}
            />
          </div>
        ))}
      </div>

      {/* General Comments Textarea */}
      <div
        className="mt-8"
        style={{
          opacity: enableCommentBox ? 1 : 0.6,
          pointerEvents: enableCommentBox ? "auto" : "none",
        }}
      >
        <form.Field
          name="comments"
          children={(fieldState) => (
            <InputTextarea
              rows={13}
              value={fieldState.state.value}
              onChange={(e) => fieldState.handleChange(e.target.value)}
              placeholder="Enter your comments here"
              className="w-full p-4 border border-gray-300 rounded-lg text-sm resize-none"
            />
          )}
        />
      </div>
    </form>
  );
});
