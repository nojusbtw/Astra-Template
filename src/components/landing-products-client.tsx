"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product-card";

interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
}

let formatter: Intl.NumberFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "EUR",
});

export function LandingProductsClient() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function load() {
      const res = await (globalThis as any).komerza.getStore();
      formatter = await (globalThis as any).komerza.createFormatter();
      if (res.success && res.data) {
        const sortedProducts = res.data.products.sort(
          (a: any, b: any) => (a.order || 0) - (b.order || 0)
        );
        const mapped: Product[] = sortedProducts.slice(0, 3).map((p: any) => {
          const variants =
            p.variants?.sort(
              (a: any, b: any) => (a.order || 0) - (b.order || 0)
            ) || [];
          
          const costs = variants.map((v: any) => v.cost);
          const minPrice = costs.length > 0 ? Math.min(...costs) : 0;
          // Use max variant price as "original" if different, to show a range/discount effect
          // or if the API provided a specific compareAt, we'd use that.
          const maxPrice = costs.length > 0 ? Math.max(...costs) : 0;

          return {
            id: p.id,
            slug: p.slug ?? p.id,
            name: p.name,
            description: p.description,
            price: minPrice,
            originalPrice: maxPrice > minPrice ? maxPrice : undefined,
            image: p.imageNames[0]
              ? `https://user-generated-content.komerza.com/${p.imageNames[0]}`
              : "/placeholder.png",
          };
        });
        setProducts(mapped);
      }
    }
    load();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
      {products.map((p) => (
        <div key={p.id} className="w-full h-full">
          <ProductCard
            id={p.id}
            slug={p.slug}
            name={p.name}
            description={p.description}
            price={p.price}
            originalPrice={p.originalPrice}
            image={p.image}
            formatter={formatter}
          />
        </div>
      ))}
    </div>
  );
}
