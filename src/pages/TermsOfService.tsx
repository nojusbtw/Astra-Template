import { UnifiedNavbar } from "@/components/unified-navbar";
import { Footer } from "@/components/footer";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-theme-primary flex flex-col">
      <UnifiedNavbar />
      <main className="container mx-auto pt-24 px-4 sm:px-6 pb-12 flex-grow">
        <div className="max-w-4xl mx-auto prose dark:prose-invert">
          <h1 className="text-3xl font-bold text-theme-primary mb-8">
            Terms of Service
          </h1>

          <p className="text-theme-secondary mb-4">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            1. Agreement to Terms
          </h2>
          <p className="text-theme-secondary mb-4">
            By accessing our website, you agree to be bound by these Terms of
            Service and to comply with all applicable laws and regulations.
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            2. Use License
          </h2>
          <p className="text-theme-secondary mb-4">
            Permission is granted to temporarily download one copy of the
            materials (information or software) on our website for personal,
            non-commercial transitory viewing only.
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            3. Disclaimer
          </h2>
          <p className="text-theme-secondary mb-4">
            The materials on our website are provided on an 'as is' basis. We
            make no warranties, expressed or implied, and hereby disclaim and
            negate all other warranties including, without limitation, implied
            warranties or conditions of merchantability, fitness for a
            particular purpose, or non-infringement of intellectual property or
            other violation of rights.
          </p>

          <h2 className="text-xl font-semibold text-theme-primary mt-8 mb-4">
            4. Limitations
          </h2>
          <p className="text-theme-secondary mb-4">
            In no event shall we or our suppliers be liable for any damages
            (including, without limitation, damages for loss of data or profit,
            or due to business interruption) arising out of the use or inability
            to use the materials on our website.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
