import React, {
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";
import { Checkbox } from "primereact/checkbox";
import { CommentsCard } from "@libs/ui";
import { useForm, Field } from "@tanstack/react-form";

import {
  DOCUMENTS_SECTION_DEFINITION,
  CONSTRUCTION_COSTS_SECTION_DEFINITION,
} from "../../../utils/data/documents-provided";
import { useAuthStore } from "@libs/store";


export type DocumentsProvidedRef = {
  getAllData: () => {
    documentsProvided: Record<string, boolean>;
    constructionCostInclusions: any;
  };
};

type DocumentsProvidedProps = {
  data: any;
  disabledUnlockSegments: boolean
};

const DocumentsProvided = forwardRef<DocumentsProvidedRef, DocumentsProvidedProps>(
  ({ data, disabledUnlockSegments }, ref) => {
    const form = useForm({
      defaultValues: {
        documents: DOCUMENTS_SECTION_DEFINITION.fields.reduce((acc, field) => {
          acc[field.name] = data.documentsProvided[field.name];
          return acc;
        }, {} as Record<string, boolean>),
      },
      onSubmit: async (values) => {
        console.log("Submitted:", values);
      },
    });
    const permission = useAuthStore((state) => state.rolePermissions);

    const commentsCardRef = useRef<any>(null);

    // Method to expose via ref
    const getAllData = () => {
      const documentsData = form.state.values.documents;

      let commentsData = {};
      if (commentsCardRef.current) {
        commentsData = commentsCardRef.current.getFormData();
      }

      return {
        documentsProvided: documentsData,
        constructionCostInclusions: commentsData,
      };
    };

    useImperativeHandle(ref, () => ({
      getAllData,
    }));

    return (
      <div>
        <h2 className="p-6 text-2xl font-semibold text-gray-500 capitalize w-3/5 h-12">
          Documents Provided
        </h2>

        <form
          onSubmit={form.handleSubmit}
          className="w-full p-6 space-y-6"
          noValidate
        >
          {DOCUMENTS_SECTION_DEFINITION.fields.map((field) => (
            <Field
              key={field.name}
              name={`documents.${field.name}`}
              form={form}
              defaultValue={data.documentsProvided[field.name]}
            >
              {(fieldApi) => {
                const checked = fieldApi.getValue();

                return (
                  <div className="flex items-center gap-4 py-3" style={{
                    opacity: (permission.create || permission.update) ? 1 : 0.6,
                    pointerEvents: (permission.create || permission.update) ? 'auto' : 'none',
                  }}>
                    <Checkbox
                      inputId={field.name}
                      checked={checked}
                      disabled={disabledUnlockSegments}
                      onChange={(e) =>
                        fieldApi.setValue(e.checked ?? false)
                      }
                      className="custom-black-checkbox w-4 h-4 text-blue-600 border-gray-300 rounded w-1/4"
                    />
                    <label
                      className="text-gray-900 text-sm w-3/4"
                      htmlFor={field.name}
                    >
                      {field.label}
                    </label>
                  </div>
                );
              }}
            </Field>
          ))}
        </form>

        <div>
          <CommentsCard
            ref={commentsCardRef}
            definition={CONSTRUCTION_COSTS_SECTION_DEFINITION}
            data={data.constructionCostInclusions}
            enableCommentBox={permission.create || permission.update}
            disabledUnlockSegments={disabledUnlockSegments}
          />
        </div>

        {/* Optional internal test button */}
        {/* <button
          onClick={() => console.log(getAllData())}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Get All Form Data
        </button> */}
      </div>
    );
  }
);

export default DocumentsProvided;
