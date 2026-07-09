"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  Handshake,
  Leaf,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

const benefits = [
  {
    icon: Building2,
    title: "Corporate Social Responsibility",
    description:
      "Partner with Aavnika to achieve your CSR goals through transparent and impactful environmental initiatives.",
  },
  {
    icon: Leaf,
    title: "Sustainability Projects",
    description:
      "Support tree plantation, biodiversity conservation, water conservation and climate-positive programs.",
  },
  {
    icon: Handshake,
    title: "Employee Engagement",
    description:
      "Organize volunteering activities and plantation drives that actively involve your employees.",
  },
  {
    icon: BadgeCheck,
    title: "Transparent Reporting",
    description:
      "Receive project updates, documentation, impact reports and photographs for every initiative.",
  },
];

export default function CSR() {
  return (
    <section
      id="csr"
      className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-950 py-24"
    >
      {/* Background Blur */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-green-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-lime-300/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-green-200 backdrop-blur-md">
              CSR Partnership
            </span>

            <h2 className="mt-6 text-5xl font-bold leading-tight text-white">
              Let's Build a
              <span className="block text-green-300">
                Sustainable Future Together
              </span>
            </h2>

            <p className="mt-8 text-lg leading-8 text-green-100">
              We collaborate with organizations that believe in creating
              measurable environmental and social impact through meaningful CSR
              initiatives.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-green-700 transition hover:bg-green-100"
              >
                Become a CSR Partner
                <ArrowRight size={18} />
              </Link>

              <Link
                href="#projects"
                className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                View Projects
              </Link>
            </div>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-6"
          >
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/10 p-7 backdrop-blur-xl transition duration-300 hover:bg-white/15"
                >
                  <div className="flex items-start gap-5">
                    <div className="rounded-2xl bg-white/10 p-4">
                      <Icon
                        size={30}
                        className="text-green-300"
                      />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 leading-7 text-green-100">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}