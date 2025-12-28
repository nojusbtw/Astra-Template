import { UnifiedNavbar } from "@/components/unified-navbar";
import { Footer } from "@/components/footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-theme-primary flex flex-col">
      <UnifiedNavbar />
      <main className="container mx-auto pt-24 px-4 sm:px-6 pb-12 flex-grow">
        <div className="max-w-4xl mx-auto prose dark:prose-invert">
          <h1 className="text-3xl font-bold text-theme-primary mb-8">
            Privacy Policy
          </h1>

          <p className="text-theme-secondary mb-4">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            Information Collection
          </h2>
          <p className="text-theme-secondary mb-4">
            We collect information from you when you register on our site, place
            an order, subscribe to our newsletter or fill out a form.
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            Information Usage
          </h2>
          <p className="text-theme-secondary mb-4">
            Any of the information we collect from you may be used in one of the
            following ways:
          </p>
          <ul className="list-disc pl-6 text-theme-secondary mb-4">
            <li>To personalize your experience</li>
            <li>To improve our website</li>
            <li>To improve customer service</li>
            <li>To process transactions</li>
            <li>To send periodic emails</li>
          </ul>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            Information Protection
          </h2>
          <p className="text-theme-secondary mb-4">
            We implement a variety of security measures to maintain the safety
            of your personal information when you place an order or enter,
            submit, or access your personal information.
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            Cookies
          </h2>
          <p className="text-theme-secondary mb-4">
            We use cookies to help us remember and process the items in your
            shopping cart and understand and save your preferences for future
            visits.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
