import { UnifiedNavbar } from "@/components/unified-navbar";
import { ProductPageClient } from "@/components/product-page-client";
import { Footer } from "@/components/footer";

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-theme-primary flex flex-col">
      <UnifiedNavbar />
      <main className="container mx-auto pt-24 px-4 sm:px-6 flex-grow">
        <ProductPageClient />
      </main>
      <Footer />
    </div>
  );
}
