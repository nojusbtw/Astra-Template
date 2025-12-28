"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function Footer() {
  const [bannerUrl, setBannerUrl] = useState("/komerza-logo.png");
  const [isBannerLoaded, setIsBannerLoaded] = useState(false);

  useEffect(() => {
    async function getBanner() {
      try {
        const url = await (globalThis as any).komerza.getStoreBannerUrl();
        if (url) {
          setBannerUrl(url);
          setIsBannerLoaded(false);
        }
      } catch (error) {
        console.warn("Failed to load store banner, using fallback:", error);
      }
    }

    getBanner();
  }, []);

  return (
    <footer className="relative border-t border-theme bg-theme-primary mt-auto">
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <img
              src={bannerUrl}
              alt="Komerza"
              className={`h-8 w-auto transition-opacity duration-300 ${
                isBannerLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setIsBannerLoaded(true)}
            />
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mb-4 md:mb-0">
            <Link
              to="/terms"
              className="text-theme-secondary hover:text-primary text-sm tracking-20-smaller transition-colors duration-300"
            >
              Terms of Service
            </Link>
            <Link
              to="/refund-policy"
              className="text-theme-secondary hover:text-primary text-sm tracking-20-smaller transition-colors duration-300"
            >
              Refund Policy
            </Link>
            <Link
              to="/privacy-policy"
              className="text-theme-secondary hover:text-primary text-sm tracking-20-smaller transition-colors duration-300"
            >
              Privacy Policy
            </Link>
          </div>
        </div>

        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-theme">
          <p className="text-center text-xs text-theme-secondary tracking-20-smaller">
            &copy; {new Date().getFullYear()} Komerza. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
