import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  return (
    <section className="pt-12 sm:pt-24 pb-0 bg-theme-primary">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-t-[2.5rem] rounded-b-none bg-primary-50 dark:bg-primary-900/10 px-6 py-12 sm:px-12 sm:py-16 md:px-20 md:py-20">
          {/* Decorative accent */}
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary-100/50 dark:bg-primary-800/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary-100/50 dark:bg-primary-800/20 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            {/* Left Column: Content */}
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-sm font-medium text-primary uppercase tracking-wider">Newsletter</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
                Subscribe to Our Newsletter.
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Get the latest updates, articles, and resources sent straight to your inbox. No spam, just quality content.
              </p>
            </div>

            {/* Right Column: Form */}
            <div className="w-full max-w-md lg:ml-auto">
              <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="sr-only">Your name</label>
                    <Input 
                      id="name"
                      placeholder="Your name" 
                      className="h-14 rounded-2xl border-0 bg-white dark:bg-gray-800/50 px-6 text-base shadow-sm placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">Your email</label>
                    <Input 
                      id="email"
                      type="email"
                      placeholder="Your email" 
                      className="h-14 rounded-2xl border-0 bg-white dark:bg-gray-800/50 px-6 text-base shadow-sm placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-primary/20"
                    />
                  </div>
                  <Button 
                    type="submit"
                    className="h-14 w-full rounded-2xl bg-primary text-lg font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-600 transition-all duration-300 hover:scale-[1.02]"
                  >
                    Subscribe
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
