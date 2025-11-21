function SkeletonBox({ className = "" }) {
  return (
    <div className={`animate-pulse bg-slate-200 rounded-md ${className}`} />
  );
}

export function LeaseInformationSkeleton() {
  return (
    <div className="space-y-6 p-4">
      {/* TOP META */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="border border-[#E2E8F0] rounded-lg p-4 bg-white flex flex-col gap-4"
          >
            <SkeletonBox className="h-4 w-24" />
            <SkeletonBox className="h-5 w-32" />
          </div>
        ))}
      </div>

      {/* CONTACT INFORMATION */}
      <div className="border border-[#E2E8F0] rounded-lg p-4 bg-white">
        <SkeletonBox className="h-5 w-44 mb-4" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <SkeletonBox className="h-4 w-24" />
              <SkeletonBox className="h-5 w-36" />
            </div>
          ))}
        </div>
      </div>

      {/* PROJECT TIMELINE */}
      <div className="border border-[#E2E8F0] rounded-lg p-4 bg-white">
        <SkeletonBox className="h-5 w-40 mb-4" />

        <div className="grid grid-cols-1 md:grid-cols-3">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="border-b border-[#E2E8F0] py-4 space-y-2">
              <SkeletonBox className="h-4 w-32" />
              <SkeletonBox className="h-5 w-24" />
            </div>
          ))}
        </div>
      </div>

      {/* PENALTY + COMMENTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-lg p-4">
          <SkeletonBox className="h-5 w-20 mb-3" />
          <SkeletonBox className="h-32 w-full rounded-lg" />
        </div>
        <div className="bg-white border border-[#E2E8F0] rounded-lg p-4">
          <SkeletonBox className="h-5 w-24 mb-3" />
          <SkeletonBox className="h-32 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
