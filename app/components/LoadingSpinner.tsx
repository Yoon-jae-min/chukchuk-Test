export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <div className="relative w-16 h-16 md:w-20 md:h-20">
        <div className="absolute inset-0 border-4 border-orange-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-orange-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
      <p className="text-gray-600 text-sm md:text-base">상품 정보를 불러오는 중...</p>
    </div>
  );
}

