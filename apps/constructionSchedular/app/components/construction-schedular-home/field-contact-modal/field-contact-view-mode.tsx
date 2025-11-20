import React from "react";
import { detailRows, InfoRow } from "./field-contact-modal.utils";
import type { FieldContactData } from "./field-contact-modal.utils";

interface ViewModeProps {
  data: FieldContactData;
}

export function FieldContactViewMode({ data }: ViewModeProps) {
  return (
    <div className="p-2 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          {data.name || "-"}
        </h2>
        <p className="text-sm text-gray-600">
          {data.type === "RD" ? "Regional Director" : "District Manager"}
        </p>
      </div>

      <div className="border border-[#E2E8F0] rounded-lg space-y-4">
        {detailRows.map((row, index) => {
          const isLast = index === detailRows.length - 1;
          const className = isLast ? "p-2" : "p-2 border-b border-[#E2E8F0]";

          return (
            <React.Fragment key={index}>
              {row.type === "single" && (
                <div className={className}>
                  <h3 className="font-medium mb-1 text-[#94A3B8] text-sm">
                    {row.label}
                  </h3>
                  <p className="text-base text-[#344054]">
                    {data[row.key as keyof FieldContactData] || "-"}
                  </p>
                </div>
              )}

              {row.type === "grid" && (
                <div className={`grid grid-cols-2 gap-4 ${className}`}>
                  {row.fields?.map((f) => (
                    <InfoRow
                      key={f.key}
                      label={f.label}
                      value={data[f.key as keyof FieldContactData] || "--"}
                    />
                  ))}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
