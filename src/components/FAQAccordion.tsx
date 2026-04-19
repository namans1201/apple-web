import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

export function FAQAccordion() {
  const faqs = [
    { question: "What is Apple Creator Studio?", answer: "Apple Creator Studio is an essential collection of professional creative apps including Final Cut Pro, Logic Pro, and Pixelmator." },
    { question: "How do I download Final Cut Pro, Motion and Compressor?", answer: "All applications are available directly through the Mac App Store." },
    { question: "How much does Final Cut Pro cost?", answer: "Final Cut Pro is available as a one-time purchase or a subscription." },
    { question: "Is Final Cut Pro just for professional video editors?", answer: "No, its intuitive interface is designed for creators of all skill levels, while still offering the advanced tools professionals rely on." }
  ];

  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-[#f5f5f7] text-[#1d1d1f] py-32 px-4 mt-32 rounded-t-[3rem]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl lg:text-[56px] font-semibold tracking-tight text-center mb-16">Questions? Answers.</h2>
        <div className="border-t border-[#d2d2d7]">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-[#d2d2d7]">
              <button
                className="w-full py-6 flex justify-between items-center text-left hover:text-black transition-colors group cursor-pointer"
                onClick={() => setOpen(open === idx ? null : idx)}
              >
                <span className="text-[24px] font-semibold tracking-tight">{faq.question}</span>
                <span className="text-[#86868b] group-hover:text-black transition-colors">
                  {open === idx ? <X size={28} /> : <Plus size={28} />}
                </span>
              </button>
              <AnimatePresence>
                {open === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-xl text-[#515154] leading-relaxed max-w-2xl">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
