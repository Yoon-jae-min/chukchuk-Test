import { ApiResponse, Product } from "@/app/types/product";

// API 엔드포인트
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchProducts(): Promise<Product[]> {
  console.log("API_URL", API_URL);
  if (!API_URL) {
    throw new Error("API URL is not configured. Please set NEXT_PUBLIC_API_URL environment variable.");
  }
  try {
    const response = await fetch(API_URL, {
      cache: "no-store", // 항상 최신 데이터 가져오기
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data: ApiResponse = await response.json();
    return data.content;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}

export function processProducts(products: Product[]): {
  available: Product[];
  soldOut: Product[];
} {
  const available: Product[] = [];
  const soldOut: Product[] = [];

  products.forEach((product) => {
    if (product.current >= product.limit) {
      soldOut.push(product);
    } else {
      available.push(product);
    }
  });

  // available 상품들을 index 순서대로 정렬
  available.sort((a, b) => a.index - b.index);
  return { available, soldOut };
}

