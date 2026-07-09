"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-green-800">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero/hero-bg.jpg"
          alt="Nature"
          className="h-full w-full object-cover object-center opacity-40 scale-105"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Decorative Blur */}
      <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-green-500/20 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-lime-400/20 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center pt-28 pb-10 md:pt-24">
        <div className="mx-auto w-full max-w-7xl px-6 text-center">

          {/* Badge */}

          <motion.span
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex max-w-full rounded-full border border-green-400/30 bg-green-500/10 px-4 py-2 text-xs font-medium tracking-wide text-green-100 backdrop-blur-md sm:px-5 sm:text-sm"
          >
            Building a Greener & Better Tomorrow
          </motion.span>

          {/* Heading */}

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-5xl text-4xl font-black leading-tight text-white sm:mt-8 sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Together We Can Protect

            <span className="mt-3 block text-green-300">
              Nature & Communities
            </span>
          </motion.h1>

          {/* Paragraph */}

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-base leading-7 text-gray-200 sm:mt-8 sm:text-lg md:text-xl"
          >
            Aavnika is dedicated to environmental conservation,
            tree plantation, cow welfare, sustainable development and
            empowering communities through impactful initiatives.
          </motion.p>

          {/* Buttons */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-10 flex flex-col items-center gap-4 sm:mt-12 sm:flex-row sm:justify-center"
          >
            <Link
              href="#volunteer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700 sm:w-auto"
            >
              Become a Volunteer
              <ArrowRight size={18} />
            </Link>

            <Link
              href="#about"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-xl transition hover:bg-white/20 sm:w-auto"
            >
              <PlayCircle size={20} />
              Learn More
            </Link>
          </motion.div>

          {/* Stats */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mx-auto mt-14 grid w-full max-w-6xl grid-cols-2 gap-4 rounded-[28px] border border-white/20 bg-white/15 p-6 shadow-2xl backdrop-blur-2xl md:mt-20 md:grid-cols-4 md:gap-6 md:p-8"
          >
            {[
              ["50K+", "Trees Planted"],
              ["150+", "Volunteers"],
              ["25+", "CSR Partners"],
              ["20+", "Villages Reached"],
            ].map(([value, label]) => (
              <div key={label} className="text-center">
                <h2 className="text-3xl font-extrabold text-green-300 sm:text-4xl">
                  {value}
                </h2>

                <p className="mt-2 text-sm text-gray-200 sm:text-base">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Scroll Indicator */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              y: [0, 8, 0],
            }}
            transition={{
              delay: 1,
              repeat: Infinity,
              duration: 2,
            }}
            className="mt-10 flex justify-center md:mt-14"
          >
            <ChevronDown
              size={34}
              className="text-white/70"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}