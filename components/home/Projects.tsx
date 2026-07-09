"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Tree Plantation",
    image: "/images/projects/tree.jpg",
    description:
      "Restoring green cover through large-scale plantation drives across urban and rural communities.",
  },
  {
    title: "Cow Welfare",
    image: "/images/projects/cow.jpg",
    description:
      "Supporting gaushalas and promoting compassionate care for rescued and abandoned cattle.",
  },
  {
    title: "Water Conservation",
    image: "/images/projects/water.jpg",
    description:
      "Building sustainable water resources through rainwater harvesting and awareness programs.",
  },
  {
    title: "Environmental Awareness",
    image: "/images/projects/environment.jpg",
    description:
      "Educating schools, colleges and communities about protecting nature for future generations.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Our Projects
          </span>

          <h2 className="mt-6 text-5xl font-bold text-gray-900">
            Creating Lasting
            <span className="block text-green-700">
              Environmental Impact
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Every initiative is designed to improve nature, strengthen
            communities and inspire sustainable living.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
              }}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg"
            >
              {/* Image */}

              <div className="relative h-[360px] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-3xl font-bold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Content */}

              <div className="space-y-6 p-8">
                <p className="leading-7 text-gray-600">
                  {project.description}
                </p>

                <Link
                  href="#"
                  className="inline-flex items-center gap-2 font-semibold text-green-700 transition hover:gap-4"
                >
                  Learn More

                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 rounded-[32px] bg-green-700 px-10 py-14 text-center text-white"
        >
          <h3 className="text-4xl font-bold">
            Join Us in Building a Better Tomorrow
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-green-100">
            Together we can create meaningful environmental impact through
            collaboration, volunteering and responsible action.
          </p>

          <Link
            href="#volunteer"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-semibold text-green-700 transition hover:bg-green-100"
          >
            Become a Volunteer
          </Link>
        </motion.div>
      </div>
    </section>
  );
}