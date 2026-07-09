"use client";

import { motion } from "framer-motion";
import { Leaf, Eye, Target, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "Creating a greener, healthier and sustainable future through environmental conservation and community-driven initiatives.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To inspire every individual and organization to become an active contributor towards protecting nature and improving lives.",
  },
  {
    icon: HeartHandshake,
    title: "Community First",
    description:
      "We believe real impact begins by empowering local communities and encouraging collective participation.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">
        {/* Images */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img
            src="/images/about/about-1.jpg"
            alt=""
            className="h-[550px] w-full rounded-3xl object-cover shadow-2xl"
          />

          <img
            src="/images/about/about-2.jpg"
            alt=""
            className="absolute -bottom-10 -right-10 h-64 w-56 rounded-3xl border-8 border-white object-cover shadow-2xl"
          />

          <div className="absolute -left-6 top-8 rounded-2xl bg-green-700 px-6 py-5 text-white shadow-xl">
            <Leaf size={32} />
            <h3 className="mt-2 text-2xl font-bold">Nature</h3>
            <p className="text-sm text-green-100">
              Our Greatest Responsibility
            </p>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            About Aavnika
          </span>

          <h2 className="mt-6 text-5xl font-bold leading-tight text-gray-900">
            Together We Build
            <span className="block text-green-700">
              A Sustainable Tomorrow
            </span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-600">
            Aavnika Foundation is committed to protecting nature,
            promoting environmental sustainability, supporting
            communities, and creating meaningful impact through
            tree plantation, water conservation, animal welfare,
            awareness campaigns, and CSR partnerships.
          </p>

          <div className="mt-12 space-y-6">
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-gray-200 p-6 transition hover:border-green-600 hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100">
                    <Icon
                      className="text-green-700"
                      size={30}
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-gray-600 leading-7">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}