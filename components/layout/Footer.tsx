"use client";

import Link from "next/link";
import {
  ArrowUp,
  Send,
  Leaf,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const quickLinks = [
  { title: "About", href: "#about" },
  { title: "Projects", href: "#projects" },
  { title: "Volunteer", href: "#volunteer" },
  { title: "Gallery", href: "#gallery" },
  { title: "Contact", href: "#contact" },
];

const initiatives = [
  "Tree Plantation",
  "Cow Welfare",
  "Water Conservation",
  "Environmental Awareness",
];

const socialLinks = [
  {
    icon: FaFacebookF,
    href: "https://facebook.com",
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    href: "https://instagram.com",
    label: "Instagram",
  },
  {
    icon: FaLinkedinIn,
    href: "https://linkedin.com",
    label: "LinkedIn",
  },
  {
    icon: FaXTwitter,
    href: "https://x.com",
    label: "X",
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#0f172a] text-white">
      {/* Background */}

      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-green-500 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-lime-500 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Top */}

        <div className="grid gap-14 border-b border-white/10 py-20 lg:grid-cols-4">
          {/* About */}

          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-green-600 p-3">
                <Leaf size={28} />
              </div>

              <h2 className="text-3xl font-bold">
                AAVNIKA
              </h2>
            </div>

            <p className="mt-6 leading-8 text-gray-300">
              Together we are building a greener, healthier and more
              sustainable future through environmental conservation,
              community participation and responsible action.
            </p>

            {/* Social Icons */}

            <div className="mt-8 flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="rounded-xl bg-white/10 p-3 transition-all duration-300 hover:bg-green-600 hover:scale-110"
                  >
                    <Icon size={18} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-xl font-semibold">
              Quick Links
            </h3>

            <div className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="block text-gray-300 transition hover:text-green-400"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Initiatives */}

          <div>
            <h3 className="text-xl font-semibold">
              Our Initiatives
            </h3>

            <div className="mt-6 space-y-4">
              {initiatives.map((item) => (
                <p
                  key={item}
                  className="text-gray-300"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Newsletter */}

          <div>
            <h3 className="text-xl font-semibold">
              Stay Connected
            </h3>

            <p className="mt-5 leading-7 text-gray-300">
              Subscribe to receive updates about our environmental
              initiatives and upcoming events.
            </p>

            <div className="mt-6 flex overflow-hidden rounded-full bg-white">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-5 text-gray-800 outline-none"
              />

              <button className="bg-green-600 px-6 text-white transition hover:bg-green-700">
                <Send size={18} />
              </button>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <Mail size={18} />

                <span className="text-gray-300">
                  hello@aavnika.org
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />

                <span className="text-gray-300">
                  +91 XXXXX XXXXX
                </span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />

                <span className="text-gray-300">
                  Ahmedabad, Gujarat
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Aavnika Foundation. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-gray-400 transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-gray-400 transition hover:text-white"
            >
              Terms & Conditions
            </Link>

            <button
              onClick={scrollToTop}
              className="rounded-full bg-green-600 p-3 transition hover:bg-green-700"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}