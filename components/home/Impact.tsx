"use client";

import { motion } from "framer-motion";
import {
  Trees,
  Users,
  Building2,
  MapPinned,
} from "lucide-react";

const stats = [
  {
    icon: Trees,
    number: "50K+",
    label: "Trees Planted",
    description: "Building greener communities through plantation drives.",
  },
  {
    icon: Users,
    number: "150+",
    label: "Active Volunteers",
    description: "Dedicated people working together for positive change.",
  },
  {
    icon: Building2,
    number: "25+",
    label: "CSR Partners",
    description: "Trusted by organizations committed to sustainability.",
  },
  {
    icon: MapPinned,
    number: "20+",
    label: "Villages Reached",
    description: "Creating environmental impact across rural communities.",
  },
];

export default function Impact() {
  return (
    <section className="relative overflow-hidden bg-[#f7fbf7] py-24">
      {/* Background Blur */}
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-lime-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Our Impact
          </span>

          <h2 className="mt-6 text-5xl font-bold text-gray-900">
            Small Actions,
            <span className="block text-green-700">
              Extraordinary Results
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Every tree planted, every volunteer inspired, and every community
            empowered contributes towards a healthier and more sustainable
            future.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                className="group rounded-3xl border border-green-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-600 hover:shadow-2xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 transition group-hover:bg-green-700">
                  <Icon
                    size={30}
                    className="text-green-700 group-hover:text-white"
                  />
                </div>

                <h3 className="mt-8 text-5xl font-bold text-green-700">
                  {item.number}
                </h3>

                <h4 className="mt-4 text-xl font-semibold text-gray-900">
                  {item.label}
                </h4>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}