"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const gallery = [
  {
    image: "/images/gallery/1.jpg",
    title: "Tree Plantation Drive",
  },
  {
    image: "/images/gallery/2.jpg",
    title: "Community Awareness",
  },
  {
    image: "/images/gallery/3.jpg",
    title: "Volunteer Activities",
  },
  {
    image: "/images/gallery/4.jpg",
    title: "Green Future",
  },
  {
    image: "/images/gallery/5.jpg",
    title: "CSR Partnership",
  },
  {
    image: "/images/gallery/6.jpg",
    title: "Nature Conservation",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-gray-50 py-24"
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
            Gallery
          </span>

          <h2 className="mt-6 text-5xl font-bold">
            Moments That
            <span className="block text-green-700">
              Create Impact
            </span>
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            Every picture tells a story of hope, dedication and
            positive environmental change.
          </p>
        </motion.div>

        {/* Gallery */}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl"
            >
              <div className="relative h-[380px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />

                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}