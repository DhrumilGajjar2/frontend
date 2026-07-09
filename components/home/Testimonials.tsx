"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Volunteer",
    image: "/images/testimonials/testimonial-demo.jpg",
    quote:
      "Being part of Aavnika has been an inspiring journey. Every plantation drive makes a visible impact on our environment.",
  },
  {
    name: "Priya Patel",
    role: "CSR Partner",
    image: "/images/testimonials/testimonial-demo.jpg",
    quote:
      "The transparency, professionalism and dedication of the Aavnika team made our CSR collaboration smooth and impactful.",
  },
  {
    name: "Amit Shah",
    role: "Community Member",
    image: "/images/testimonials/testimonial-demo.jpg",
    quote:
      "The awareness programs and environmental initiatives have created a positive change in our community.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Testimonials
          </span>

          <h2 className="mt-6 text-5xl font-bold">
            Voices Behind
            <span className="block text-green-700">
              Our Mission
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Hear what our volunteers, partners and communities have to say
            about their journey with Aavnika.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <Quote className="text-green-600" size={40} />

              <p className="mt-6 leading-8 text-gray-600">
                "{item.quote}"
              </p>

              <div className="mt-8 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>

                  <div className="mt-2 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        fill="#16a34a"
                        color="#16a34a"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}