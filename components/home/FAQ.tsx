"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How can I become a volunteer?",
    answer:
      "You can register through our volunteer form. Once registered, our team will contact you regarding upcoming activities and events.",
  },
  {
    question: "How can my company partner with Aavnika?",
    answer:
      "Companies can collaborate through CSR initiatives, employee volunteering programs, environmental campaigns and sustainability projects.",
  },
  {
    question: "How are donations utilized?",
    answer:
      "Every contribution is used transparently for environmental initiatives, plantation drives, awareness campaigns and community development programs.",
  },
  {
    question: "Can students participate in events?",
    answer:
      "Absolutely. We encourage students, colleges and educational institutions to actively participate in our environmental initiatives.",
  },
  {
    question: "Will volunteers receive certificates?",
    answer:
      "Yes. Volunteers who participate in eligible activities may receive digital or printed certificates based on the event guidelines.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-gray-50 py-24"
    >
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-5xl font-bold">
            Got Questions?
            <span className="block text-green-700">
              We've Got Answers
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Everything you need to know before joining Aavnika.
          </p>
        </motion.div>

        <div className="space-y-5">
          {faqs.map((faq, index) => {
            const open = active === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
              >
                <button
                  onClick={() =>
                    setActive(open ? null : index)
                  }
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </span>

                  {open ? (
                    <Minus className="text-green-700" />
                  ) : (
                    <Plus className="text-green-700" />
                  )}
                </button>

                <AnimatePresence>
                  {open && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                    >
                      <p className="px-6 pb-6 leading-8 text-gray-600">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}