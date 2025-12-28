import { UnifiedNavbar } from "@/components/unified-navbar";
import { Footer } from "@/components/footer";

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-theme-primary flex flex-col">
      <UnifiedNavbar />
      <main className="container mx-auto pt-24 px-4 sm:px-6 pb-12 flex-grow">
        <div className="max-w-4xl mx-auto prose dark:prose-invert">
          <h1 className="text-3xl font-bold text-theme-primary mb-8">
            Refund Policy
          </h1>

          <p className="text-theme-secondary mb-4">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            Returns
          </h2>
          <p className="text-theme-secondary mb-4">
            Our policy lasts 30 days. If 30 days have gone by since your
            purchase, unfortunately we can’t offer you a refund or exchange.
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            Refunds (if applicable)
          </h2>
          <p className="text-theme-secondary mb-4">
            Once your return is received and inspected, we will send you an
            email to notify you that we have received your returned item. We
            will also notify you of the approval or rejection of your refund.
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            Digital Products
          </h2>
          <p className="text-theme-secondary mb-4">
            We do not issue refunds for digital products once the order is
            confirmed and the product is sent. We recommend contacting us for
            assistance if you experience any issues receiving or downloading our
            products.
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            Contact Us
          </h2>
          <p className="text-theme-secondary mb-4">
            If you have any questions about our Returns and Refunds Policy,
            please contact us.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
