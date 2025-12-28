"use client";

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Package, HelpCircle, ArrowRight, Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartButton } from "./cart-button";
import { SearchButton } from "./search-button";
import { useTheme } from "@/hooks/use-theme";

export function UnifiedNavbar() {
  const { theme, setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [bannerUrl, setBannerUrl] = useState("/komerza-logo.png");
  const [isBannerLoaded, setIsBannerLoaded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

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
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLandingPage = location.pathname === "/";
  const isProductsPage = location.pathname === "/products";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-16 transition-all duration-200 border-gray-200 dark:border-gray-800 ${
        isScrolled
          ? "bg-gray-50/90 dark:bg-black/75 backdrop-blur-md border-b shadow-sm dark:shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto h-full flex items-center justify-between px-4 sm:px-6">
        <div className="flex items-center space-x-8">
          <Link to="/">
            <img
              src={bannerUrl}
              alt="Komerza"
              className={`h-8 w-auto transition-opacity duration-300 ${
                isBannerLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setIsBannerLoaded(true)}
            />
          </Link>

          <div className="items-center gap-4 hidden md:flex">
            <Link
              to="/"
              className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 transition-colors duration-300 ${
                isLandingPage
                  ? "text-primary hover:text-primary hover:bg-primary/10 bg-primary/10"
                  : "text-theme-secondary hover:text-primary hover:bg-primary/10 bg-transparent"
              }`}
            >
              <Home className="w-[18px] h-[18px]" />
              <span className="text-sm font-normal tracking-20-smaller">
                Home
              </span>
            </Link>
            <Link
              to="/products"
              className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 transition-colors duration-300 ${
                isProductsPage
                  ? "text-primary hover:text-primary hover:bg-primary/10 bg-primary/10"
                  : "text-theme-secondary hover:text-primary hover:bg-primary/10 bg-transparent"
              }`}
            >
              <Package className="w-[18px] h-[18px]" />
              <span className="text-sm font-normal tracking-20-smaller">
                Products
              </span>
            </Link>
            <Link
              to="/dashboard/support"
              reloadDocument
              className="text-theme-secondary hover:text-primary hover:bg-primary/10 flex items-center gap-2 rounded-md bg-transparent px-2.5 py-1.5 transition-colors duration-300"
            >
              <HelpCircle className="w-[18px] h-[18px]" />
              <span className="text-sm font-normal tracking-20-smaller">
                Support
              </span>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-theme-secondary hover:text-primary hover:bg-primary/10 w-8 h-8 rounded-md transition-colors duration-300"
            onClick={() => {
              if (theme === "system") {
                const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                setTheme(isDark ? "light" : "dark");
              } else {
                setTheme(theme === "dark" ? "light" : "dark");
              }
            }}
            aria-label="Toggle theme"
          >
            <Sun className="h-[18px] w-[18px] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          <SearchButton />
          <CartButton />
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden flex bg-transparent border border-gray-300 dark:border-white/20 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 h-8 w-8 md:w-auto md:px-3 p-0 md:py-2 rounded-md items-center justify-center md:gap-2 text-sm tracking-20-smaller transition-all duration-300 relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
          <Link to="/dashboard" reloadDocument>
            <Button className="bg-primary text-white hover:bg-primary-600 h-8 px-4 py-2 rounded-md flex items-center gap-2 text-sm tracking-20-smaller transition-all duration-300 font-normal">
              <span>Client Area</span>
              <ArrowRight className="w-[18px] h-[18px]" />
            </Button>
          </Link>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-black/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <Link
              to="/"
              className={`flex items-center gap-3 rounded-md px-3 py-2 transition-colors duration-300 ${
                isLandingPage
                  ? "text-primary bg-primary/10"
                  : "text-theme-secondary hover:text-primary hover:bg-primary/10"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Home className="w-5 h-5" />
              <span className="text-base font-normal">Home</span>
            </Link>
            <Link
              to="/products"
              className={`flex items-center gap-3 rounded-md px-3 py-2 transition-colors duration-300 ${
                isProductsPage
                  ? "text-primary bg-primary/10"
                  : "text-theme-secondary hover:text-primary hover:bg-primary/10"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Package className="w-5 h-5" />
              <span className="text-base font-normal">Products</span>
            </Link>
            <Link
              to="/dashboard/support"
              reloadDocument
              className="flex items-center gap-3 rounded-md px-3 py-2 text-theme-secondary hover:text-primary hover:bg-primary/10 transition-colors duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <HelpCircle className="w-5 h-5" />
              <span className="text-base font-normal">Support</span>
            </Link>

            <div className="border-t border-gray-200 dark:border-gray-800 pt-4 space-y-4">
              <Link
                to="/dashboard"
                reloadDocument
                className="block"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Button className="w-full bg-primary text-white hover:bg-primary-600 h-10 px-4 py-2 rounded-md flex items-center justify-center gap-2 text-base transition-all duration-300 font-normal">
                  <span>Client Area</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
