import { Product } from "@/app/types/product";

interface ProductCardProps {
  product: Product;
  isSoldOut?: boolean;
  index?: number;
  searchQuery?: string;
}

export default function ProductCard({
  product,
  isSoldOut = false,
  index = 0,
  searchQuery = "",
}: ProductCardProps) {
  const progressPercentage = Math.min((product.current / product.limit) * 100, 100);
  const remainingCount = product.limit - product.current;
  const isAlmostSoldOut = progressPercentage >= 85 && !isSoldOut;

  // 검색어 하이라이트 함수
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;

    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <mark
              key={i}
              className="bg-orange-200 text-orange-900 font-semibold px-1 rounded"
            >
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <div
      className={`
        relative bg-white rounded-lg shadow-md overflow-hidden
        transition-all duration-300 hover:shadow-xl hover:scale-[1.02]
        ${isSoldOut ? "opacity-70 grayscale" : "hover:border-orange-300 border-2 border-transparent"}
        animate-fade-in
      `}
      style={{
        animationDelay: `${index * 50}ms`,
        animationFillMode: "both",
      }}
      role="article"
      aria-label={`${product.name}, ${product.price}`}
    >
      {/* 이미지 영역 - null이어도 공간 확보 */}
      <div className="w-full aspect-square bg-gradient-to-br from-orange-50 via-gray-50 to-orange-100 flex items-center justify-center relative overflow-hidden group">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400">
            <svg
              className="w-16 h-16 md:w-20 md:h-20 mb-2 opacity-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-xs md:text-sm font-medium">이미지 준비중</span>
          </div>
        )}
        {isSoldOut && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center backdrop-blur-sm">
            <div className="bg-red-600 text-white px-4 py-2 rounded-full font-bold text-sm md:text-base shadow-lg">
              품절
            </div>
          </div>
        )}
        {isAlmostSoldOut && !isSoldOut && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-md animate-pulse">
            마감 임박
          </div>
        )}
      </div>

      {/* 상품 정보 */}
      <div className="p-4 md:p-5">
        <h3 className="font-semibold text-base md:text-lg lg:text-xl mb-2 text-gray-800 line-clamp-2 min-h-[3rem] md:min-h-[3.5rem]">
          {searchQuery ? highlightText(product.name, searchQuery) : product.name}
        </h3>
        <p className="text-xl md:text-2xl font-bold text-orange-600 mb-4">
          {product.price}
        </p>

        {/* 진행률 표시 */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs md:text-sm">
            <span className="text-gray-600 font-medium">주문 현황</span>
            <div className="flex items-center gap-2">
              {!isSoldOut && (
                <span className="text-gray-500 text-xs">
                  남은 수량: <span className="font-semibold text-gray-700">{remainingCount}개</span>
                </span>
              )}
              <span className={`font-bold ${isSoldOut ? "text-gray-500" : "text-gray-800"}`}>
                {product.current} / {product.limit}
              </span>
            </div>
          </div>
          <div className="relative w-full bg-gray-200 rounded-full h-2.5 md:h-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                isSoldOut
                  ? "bg-gray-400"
                  : progressPercentage >= 80
                  ? "bg-gradient-to-r from-red-500 to-red-600"
                  : progressPercentage >= 50
                  ? "bg-gradient-to-r from-yellow-400 to-yellow-500"
                  : "bg-gradient-to-r from-green-400 to-green-500"
              }`}
              style={{ width: `${progressPercentage}%` }}
              role="progressbar"
              aria-valuenow={product.current}
              aria-valuemin={0}
              aria-valuemax={product.limit}
              aria-label={`주문 진행률 ${Math.round(progressPercentage)}%`}
            />
            {!isSoldOut && progressPercentage > 0 && (
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] md:text-xs font-semibold text-gray-600">
                {Math.round(progressPercentage)}%
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

