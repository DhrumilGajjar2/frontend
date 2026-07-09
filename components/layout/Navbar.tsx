"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Heart } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navigation = [
  {
    title: "About",
    items: [
      { label: "Our Story", href: "#about" },
      { label: "Mission", href: "#mission" },
      { label: "Vision", href: "#vision" },
      { label: "Team", href: "#team" },
    ],
  },
  {
    title: "Projects",
    items: [
      { label: "Tree Plantation", href: "#tree-plantation" },
      { label: "Cow Welfare", href: "#cow-welfare" },
      { label: "Water Conservation", href: "#water-conservation" },
      { label: "Future Projects", href: "#future-projects" },
    ],
  },
  {
    title: "Get Involved",
    items: [
      { label: "Volunteer", href: "#volunteer" },
      { label: "CSR Partnership", href: "#csr" },
      { label: "Become Member", href: "#member" },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        navRef.current &&
        !navRef.current.contains(e.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/20 bg-white/80 shadow-lg backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div
        ref={navRef}
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8"
      >
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-wide text-green-700"
        >
          AAVNIKA
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((menu, index) => (
            <div key={menu.title} className="relative">
              <button
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === index ? null : index
                  )
                }
                className="flex items-center gap-1 font-medium text-gray-700 transition hover:text-green-700"
              >
                {menu.title}
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    activeDropdown === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeDropdown === index && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 10 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-2 w-60 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
                  >
                    {menu.items.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block px-5 py-3 text-sm text-gray-700 transition hover:bg-green-50 hover:text-green-700"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          <Link
            href="#gallery"
            className="font-medium text-gray-700 transition hover:text-green-700"
          >
            Gallery
          </Link>

          <Link
            href="#contact"
            className="font-medium text-gray-700 transition hover:text-green-700"
          >
            Contact
          </Link>
        </nav>

        {/* Right Side */}
        <div className="hidden lg:block">
          <Link
            href="#donate"
            className="inline-flex items-center gap-2 rounded-full bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            <Heart size={18} />
            Donate
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.25 }}
            className="border-t bg-white lg:hidden"
          >
            <div className="space-y-4 px-6 py-6">
              {navigation.map((menu) => (
                <div key={menu.title}>
                  <p className="mb-2 font-semibold text-green-700">
                    {menu.title}
                  </p>

                  <div className="ml-4 space-y-2">
                    {menu.items.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block text-gray-600"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <Link
                href="#gallery"
                className="block font-medium"
                onClick={() => setMobileOpen(false)}
              >
                Gallery
              </Link>

              <Link
                href="#contact"
                className="block font-medium"
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </Link>

              <Link
                href="#donate"
                className="mt-4 flex items-center justify-center rounded-full bg-green-700 py-3 font-semibold text-white"
                onClick={() => setMobileOpen(false)}
              >
                Donate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}