"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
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
            Contact Us
          </span>

          <h2 className="mt-6 text-5xl font-bold text-gray-900">
            Let's Create
            <span className="block text-green-700">
              A Positive Impact Together
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Whether you're an individual, volunteer, organization or CSR
            partner, we'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="rounded-3xl bg-green-700 p-8 text-white">
              <h3 className="text-3xl font-bold">
                Contact Information
              </h3>

              <p className="mt-3 text-green-100">
                We'd be happy to connect with you.
              </p>

              <div className="mt-10 space-y-8">
                <div className="flex gap-4">
                  <MapPin className="mt-1" />

                  <div>
                    <h4 className="font-semibold">Address</h4>
                    <p className="text-green-100">
                      Ahmedabad, Gujarat, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="mt-1" />

                  <div>
                    <h4 className="font-semibold">Phone</h4>
                    <p className="text-green-100">
                      +91 XXXXX XXXXX
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="mt-1" />

                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-green-100">
                      hello@aavnika.org
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="mt-1" />

                  <div>
                    <h4 className="font-semibold">
                      Working Hours
                    </h4>
                    <p className="text-green-100">
                      Monday - Saturday
                    </p>
                    <p className="text-green-100">
                      9:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}

            <div className="overflow-hidden rounded-3xl">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=Ahmedabad&output=embed"
                className="h-[350px] w-full border-0"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right */}

          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <input
                placeholder="First Name"
                className="rounded-xl border p-4 outline-none focus:border-green-600"
              />

              <input
                placeholder="Last Name"
                className="rounded-xl border p-4 outline-none focus:border-green-600"
              />
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <input
                type="email"
                placeholder="Email Address"
                className="rounded-xl border p-4 outline-none focus:border-green-600"
              />

              <input
                placeholder="Phone Number"
                className="rounded-xl border p-4 outline-none focus:border-green-600"
              />
            </div>

            <input
              placeholder="Subject"
              className="mt-6 w-full rounded-xl border p-4 outline-none focus:border-green-600"
            />

            <textarea
              rows={6}
              placeholder="Write your message..."
              className="mt-6 w-full rounded-xl border p-4 outline-none focus:border-green-600"
            />

            <button
              className="mt-8 flex items-center gap-2 rounded-full bg-green-700 px-8 py-4 font-semibold text-white transition hover:bg-green-800"
            >
              <Send size={18} />
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}