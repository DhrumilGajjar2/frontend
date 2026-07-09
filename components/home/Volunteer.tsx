"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  UserPlus,
  CalendarCheck2,
  Trees,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Register",
    description:
      "Become a member of Aavnika by filling out a simple volunteer registration form.",
  },
  {
    icon: CalendarCheck2,
    title: "Join Activities",
    description:
      "Participate in plantation drives, awareness campaigns and community events.",
  },
  {
    icon: Trees,
    title: "Create Impact",
    description:
      "Together we create measurable environmental and social change for future generations.",
  },
];

export default function Volunteer() {
  return (
    <section
      id="volunteer"
      className="relative overflow-hidden py-28"
    >
      {/* Background Image */}

      <div className="absolute inset-0">
        <img
          src="/images/volunteer-bg.jpg"
          alt="Volunteer Background"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Blur Circles */}

      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[40px] border border-white/10 bg-white/10 backdrop-blur-2xl"
        >
          <div className="grid items-center lg:grid-cols-2">
            {/* Left */}

            <div className="p-12 lg:p-16">
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-green-200">
                Join Our Mission
              </span>

              <h2 className="mt-6 text-5xl font-bold leading-tight text-white">
                Become a Volunteer
                <span className="block text-green-300">
                  Make Every Action Count
                </span>
              </h2>

              <p className="mt-8 text-lg leading-8 text-gray-200">
                Whether you are a student, working professional or simply
                passionate about protecting nature, your contribution can
                inspire meaningful environmental change.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/volunteer"
                  className="inline-flex items-center gap-2 rounded-full bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700"
                >
                  Join Now

                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="#projects"
                  className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Projects
                </Link>
              </div>
            </div>

            {/* Right */}

            <div className="space-y-6 p-10 lg:p-14">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.2,
                    }}
                    viewport={{ once: true }}
                    className="flex gap-5 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-md"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-600">
                      <Icon
                        size={28}
                        className="text-white"
                      />
                    </div>

                    <div>
                      <h3 className="text-2xl font-semibold text-white">
                        {step.title}
                      </h3>

                      <p className="mt-2 leading-7 text-gray-200">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}