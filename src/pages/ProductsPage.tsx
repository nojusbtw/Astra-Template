import { UnifiedNavbar } from "@/components/unified-navbar";
import { ProductsPageClient } from "@/components/products-page-client";
import { Footer } from "@/components/footer";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-theme-primary relative overflow-hidden flex flex-col">
      <UnifiedNavbar />
      <main className="container mx-auto pt-24 px-4 sm:px-6 flex-grow">
        <ProductsPageClient />
      </main>
      <Footer />
    </div>
  );
}
