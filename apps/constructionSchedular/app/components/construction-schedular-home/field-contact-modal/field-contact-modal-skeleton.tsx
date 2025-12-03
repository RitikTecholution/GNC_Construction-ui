import React from "react";

export function FieldContactViewModeSkeleton() {
  return (
    <div className="p-2 space-y-4 animate-pulse">

      {/* Name + Title */}
      <div className="p-2">
        <div className="h-5 w-40 bg-slate-200 rounded mb-2" />
        <div className="h-4 w-28 bg-slate-300 rounded" />
      </div>

      {/* Card */}
      <div className="border border-[#E2E8F0] rounded-lg space-y-4">

        {/* 6 Skeleton Rows (you can adjust count later) */}
        {[1, 2, 3, 4, 5, 6].map((i, idx) => {
          const isLast = idx === 5;
          const rowClass = isLast
            ? "p-2"
            : "p-2 border-b border-[#E2E8F0]";

          // alternate between single row and grid for realism
          const isGrid = i % 2 === 0;

          return (
            <div key={i} className={rowClass}>
              {isGrid ? (
                <div className="grid grid-cols-2 gap-4">
                  {[1, 2].map((g) => (
                    <div key={g} className="p-2">
                      <div className="h-3 w-24 bg-slate-200 rounded mb-2" />
                      <div className="h-4 w-32 bg-slate-300 rounded" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-2">
                  <div className="h-3 w-24 bg-slate-200 rounded mb-2" />
                  <div className="h-4 w-40 bg-slate-300 rounded" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
