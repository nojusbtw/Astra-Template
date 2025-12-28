import { useState } from "react";
import { cn } from "@/lib/utils";
import { Play } from "lucide-react";

export function Video() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold text-theme-primary mb-4 heading-semibold">
            Watch the demo
          </h2>
          <p className="text-theme-secondary text-lg max-w-2xl mx-auto">
            See how our platform can transform your workflow with this quick overview.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="relative aspect-video w-full rounded-xl overflow-hidden shadow-xl border border-gray-200/50 dark:border-gray-700/50 bg-black/5 dark:bg-white/5">
            {!isPlaying ? (
              <button
                onClick={() => setIsPlaying(true)}
                className="group relative w-full h-full block cursor-pointer focus:outline-none"
                aria-label="Play video"
              >
                <img
                  src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
                  alt="Video thumbnail"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/90 dark:bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-white dark:group-hover:bg-white/20">
                    <Play className="w-6 h-6 sm:w-8 sm:h-8 text-primary fill-current ml-1" />
                  </div>
                </div>
              </button>
            ) : (
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Product Demo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -inset-4 -z-10 bg-primary/5 dark:bg-primary/10 rounded-2xl blur-2xl opacity-50" />
        </div>
      </div>
    </section>
  );
}
