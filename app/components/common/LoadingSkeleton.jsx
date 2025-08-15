const LoadingSkeleton = () => {
  return (
    <div role="status" aria-live="polite" aria-label="Loading content..." className="space-y-8 animate-pulse">
      {/* Section Header Skeleton */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-gray-700 rounded"></div>
          <div className="w-48 h-8 bg-gray-700 rounded"></div>
        </div>
        <div className="w-24 h-10 bg-gray-700 rounded-full"></div>
      </div>

      {/* Cards Grid Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-square bg-gray-700 rounded-lg"></div>
            <div className="space-y-2">
              <div className="w-full h-4 bg-gray-700 rounded"></div>
              <div className="w-3/4 h-3 bg-gray-700 rounded"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Repeat for multiple sections */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-gray-700 rounded"></div>
          <div className="w-40 h-8 bg-gray-700 rounded"></div>
        </div>
        <div className="w-24 h-10 bg-gray-700 rounded-full"></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-square bg-gray-700 rounded-lg"></div>
            <div className="space-y-2">
              <div className="w-full h-4 bg-gray-700 rounded"></div>
              <div className="w-3/4 h-3 bg-gray-700 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingSkeleton;