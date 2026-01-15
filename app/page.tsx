"use client";

import { useEffect, useState, useMemo } from "react";
import { Product } from "@/app/types/product";
import { fetchProducts, processProducts } from "@/app/utils/api";
import ProductCard from "@/app/components/ProductCard";
import LoadingSpinner from "@/app/components/LoadingSpinner";
import SkeletonCard from "@/app/components/SkeletonCard";
import SearchBar from "@/app/components/SearchBar";
import ScrollToTop from "@/app/components/ScrollToTop";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [availableProducts, setAvailableProducts] = useState<Product[]>([]);
  const [soldOutProducts, setSoldOutProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProducts();
        setProducts(data);
        const { available, soldOut } = processProducts(data);
        setAvailableProducts(available);
        setSoldOutProducts(soldOut);
      } catch (err) {
        setError("상품 정보를 불러오는데 실패했습니다.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // 검색 필터링 - 리스트만 필터링하고 제목은 그대로 유지
  const filteredAvailable = useMemo(() => {
    if (!searchQuery.trim()) return availableProducts;
    const query = searchQuery.toLowerCase().trim();
    return availableProducts.filter((product) =>
      product.name.toLowerCase().includes(query)
    );
  }, [availableProducts, searchQuery]);

  const filteredSoldOut = useMemo(() => {
    if (!searchQuery.trim()) return soldOutProducts;
    const query = searchQuery.toLowerCase().trim();
    return soldOutProducts.filter((product) =>
      product.name.toLowerCase().includes(query)
    );
  }, [soldOutProducts, searchQuery]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-6 md:py-8">
          <header className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-2">
              척척밥상 공동구매
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              신선한 식자재와 먹을거리를 함께 구매하세요
            </p>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="mb-6">
            <svg
              className="w-20 h-20 mx-auto text-red-500 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">오류가 발생했습니다</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => {
              setError(null);
              setLoading(true);
              window.location.reload();
            }}
            className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-all duration-200 font-semibold shadow-md hover:shadow-lg transform hover:scale-105"
          >
            다시 시도
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* 헤더 */}
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-2">
            척척밥상 공동구매
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            신선한 식자재와 먹을거리를 함께 구매하세요
          </p>
        </header>

        {/* 상품 목록 */}
        <div className="space-y-10 md:space-y-12">
          {/* 판매 중인 상품 */}
          {availableProducts.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-4 md:mb-6 flex-wrap gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800 whitespace-nowrap">
                    판매 중인 상품
                  </h2>
                  <SearchBar
                    value={searchQuery}
                    onChange={setSearchQuery}
                    compact={true}
                  />
                </div>
                <span className="text-sm md:text-base text-gray-600 font-medium bg-orange-50 px-3 py-1 rounded-full whitespace-nowrap">
                  {availableProducts.length}개
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {filteredAvailable.length > 0 ? (
                  filteredAvailable.map((product, idx) => (
                    <ProductCard
                      key={product.index}
                      product={product}
                      searchQuery={searchQuery}
                      index={idx}
                    />
                  ))
                ) : searchQuery ? (
                  <div className="col-span-full text-center py-8 text-gray-500">
                    검색 결과가 없습니다
                  </div>
                ) : null}
              </div>
            </section>
          )}

          {/* 품절 상품 */}
          {soldOutProducts.length > 0 && (
            <section className="opacity-90">
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-gray-600">
                  품절 상품
                </h2>
                <span className="text-sm md:text-base text-gray-500 font-medium bg-gray-100 px-3 py-1 rounded-full">
                  {soldOutProducts.length}개
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {filteredSoldOut.length > 0 ? (
                  filteredSoldOut.map((product, idx) => (
                    <ProductCard
                      key={product.index}
                      product={product}
                      isSoldOut={true}
                      searchQuery={searchQuery}
                      index={filteredAvailable.length + idx}
                    />
                  ))
                ) : searchQuery ? (
                  <div className="col-span-full text-center py-8 text-gray-500">
                    검색 결과가 없습니다
                  </div>
                ) : (
                  soldOutProducts.map((product, idx) => (
                    <ProductCard
                      key={product.index}
                      product={product}
                      isSoldOut={true}
                      index={availableProducts.length + idx}
                    />
                  ))
                )}
              </div>
            </section>
          )}

          {/* 상품이 없는 경우 */}
          {availableProducts.length === 0 && soldOutProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">등록된 상품이 없습니다.</p>
            </div>
          )}
        </div>
      </div>
      <ScrollToTop />
    </div>
  );
}

