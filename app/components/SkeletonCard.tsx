export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
      {/* 이미지 스켈레톤 */}
      <div className="w-full aspect-square bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200"></div>
      
      {/* 정보 스켈레톤 */}
      <div className="p-4 space-y-3">
        <div className="h-5 bg-gray-200 rounded w-3/4"></div>
        <div className="h-6 bg-gray-200 rounded w-1/2"></div>
        <div className="space-y-2">
          <div className="flex justify-between">
            <div className="h-4 bg-gray-200 rounded w-20"></div>
            <div className="h-4 bg-gray-200 rounded w-16"></div>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

