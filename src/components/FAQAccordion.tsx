import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeInOnScroll } from "./FadeInOnScroll";

export function FAQAccordion() {
  const faqs = [
    { 
      question: "What is Apple Creator Studio?", 
      answer: "Apple Creator Studio is an essential collection of professional creative apps including Final Cut Pro, Logic Pro, Pixelmator Pro, Motion, MainStage and Compressor — everything you need to create incredible content." 
    },
    { 
      question: "How do I download Final Cut Pro, Motion and Compressor?", 
      answer: "All applications are available directly through the Mac App Store. Final Cut Pro for iPad is available on the App Store for iPad." 
    },
    { 
      question: "How much does Final Cut Pro cost?", 
      answer: "Final Cut Pro is available as part of Apple Creator Studio with a free trial, or as individual subscriptions. Check the Mac App Store for current pricing." 
    },
    { 
      question: "Is Final Cut Pro just for professional video editors?", 
      answer: "No, its intuitive interface is designed for creators of all skill levels, while still offering the advanced tools professionals rely on. Whether you're creating for social media or cinema, Final Cut Pro scales to your needs." 
    },
    { 
      question: "Does Final Cut Pro work on iPad?", 
      answer: "Yes! Final Cut Pro is available on iPad with a touch-first interface, Apple Pencil support, and Live Multicam — making it easy to edit your footage wherever you are." 
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#f5f5f7] text-[#1d1d1f] py-24 px-4 rounded-t-[2.5rem]">
      <div className="max-w-[680px] mx-auto">
        <FadeInOnScroll>
          <h2 className="text-[40px] lg:text-[48px] font-semibold tracking-[-0.015em] text-center mb-12">
            Questions? Answers.
          </h2>
        </FadeInOnScroll>
        
        <div className="border-t border-[#d2d2d7]">
          {faqs.map((faq, idx) => (
            <FadeInOnScroll key={idx} delay={0.05 * idx}>
              <div className="border-b border-[#d2d2d7]">
                <button
                  className="w-full py-5 flex justify-between items-center text-left group cursor-pointer"
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                >
                  <span className="text-[19px] font-semibold tracking-tight pr-4 group-hover:text-[#1d1d1f]/80 transition-colors">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: openIndex === idx ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className="text-[#86868b] flex-shrink-0 text-2xl font-light leading-none"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-[17px] text-[#515154] leading-[1.47] max-w-xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
