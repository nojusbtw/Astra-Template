import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category?: string;
  isBestSeller?: boolean;
  formatter: Intl.NumberFormat;
}

export function ProductCard({
  slug,
  name,
  description,
  price,
  originalPrice,
  image,
  category = "Software",
  isBestSeller = true,
  formatter,
}: ProductCardProps) {
  return (
    <Link to={`/product?id=${encodeURIComponent(slug)}`} className="group block h-full">
      <div className="relative flex flex-col h-full w-full overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-primary/50 dark:hover:border-primary/50 group-hover:-translate-y-1">
        
        {/* Image Header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Best Seller Badge */}
          {isBestSeller && (
            <div className="absolute top-3 left-3 z-10">
              <Badge className="bg-white/90 dark:bg-black/90 text-black dark:text-white hover:bg-white dark:hover:bg-black border-0 backdrop-blur-md px-3 py-1 text-xs font-semibold shadow-sm">
                Best Seller
              </Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          {/* Title & Category */}
          <div className="mb-3 flex items-start justify-between gap-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
              {name}
            </h3>
            <span className="shrink-0 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 px-2.5 py-0.5 text-[10px] font-medium text-gray-600 dark:text-gray-300 uppercase tracking-wider">
              {category}
            </span>
          </div>

          {/* Description */}
          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 line-clamp-2 flex-grow">
            {description}
          </p>

          {/* Footer: Price & CTA */}
          <div className="mt-auto flex items-center justify-between gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold text-primary">
                  {formatter.format(price)}
                </span>
              </div>
            </div>

            <Button className="rounded-full bg-primary hover:bg-primary-600 text-white shadow-lg shadow-primary/20 px-6 font-medium transition-all duration-300 group-hover:scale-105">
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
