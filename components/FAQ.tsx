"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_DATA: FAQItem[] = [
  {
    question: "How can I track my TCS parcel online?",
    answer:
      "To track your TCS parcel online, enter your 8 to 15-digit Consignment Note (CN) number into the tracking input box at the top of this page and click 'Track Shipment'. Our system queries the courier network and displays your shipment's current status, origin and destination cities, and a chronological history of recorded checkpoint scans.",
  },
  {
    question: "What is a TCS CN number?",
    answer:
      "A TCS CN number (Consignment Note number) is a unique tracking identifier assigned to every package, document, or freight shipment when it is registered with TCS Express. It links your physical shipment to the electronic manifest and is scanned at each transit facility, sorting hub, and delivery vehicle.",
  },
  {
    question: "Where can I find my tracking number?",
    answer:
      "Your tracking number is printed on the physical booking receipt or airway bill (AWB) issued by the TCS Express Centre counter representative. If your parcel was dispatched by an e-commerce store or corporate merchant, the CN number is typically sent via SMS or listed in your online order dispatch email.",
  },
  {
    question: "How can I check TCS delivery status?",
    answer:
      "You can check your delivery status directly through this tracking portal by submitting your CN number. The status panel clearly shows whether your shipment is Booked, Picked Up, In Transit, Arrived at Destination Hub, Out for Delivery, or Delivered.",
  },
  {
    question: "What does In Transit mean?",
    answer:
      "In Transit indicates that your shipment has left the origin pickup facility or regional sorting hub and is actively moving through the courier transport network—either via road linehaul transport, domestic air express freight, or multimodal cargo—en route to the destination city delivery center.",
  },
  {
    question: "What does Out for Delivery mean?",
    answer:
      "Out for Delivery signifies that your package has arrived at the local courier delivery station in your area, has been assigned to a courier rider or delivery van driver, and is scheduled for physical delivery to your doorstep during normal operational delivery hours today.",
  },
  {
    question: "Why is my TCS tracking number not working?",
    answer:
      "If your tracking number is not returning records, verify that you typed all digits correctly without spaces or accidental extra characters. If a parcel was booked very recently (within the last few hours), it might not appear online until the counter staff completes the initial manifest intake scan. If the issue persists for more than 12 hours, confirm the number with the sender or booking express center.",
  },
  {
    question: "How long does TCS delivery take?",
    answer:
      "Delivery transit time depends entirely on the specific service tier selected at booking and the distance between origin and destination cities. For domestic express within Pakistan, Overnight Express typically delivers within 1 to 2 business days between major cities, while Economy or Overland cargo services may take 3 to 5 business days. Remote or rural destinations require additional transit time.",
  },
  {
    question: "Can I track an international shipment?",
    answer:
      "Yes, international shipments booked through TCS International Express can be tracked using their assigned international tracking reference or airway bill number. International consignments will display customs clearance milestones and international air freight movements.",
  },
  {
    question: "What should I do if my parcel is delayed?",
    answer:
      "If your parcel has exceeded the expected delivery window, first review the latest checkpoint remarks on this tracking portal to check if an address query, consignee contact attempt, or weather delay was logged. If no recent updates appear, contact the official TCS customer helpline or visit your nearest TCS Express Centre with your physical booking receipt to file an inquiry.",
  },
];

interface FAQProps {
  showHeading?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}

export default function FAQ({
  showHeading = true,
  headingLevel = "h3",
  className = "",
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const QuestionHeading = headingLevel;

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Structured Data for Google Rich Snippets (FAQPage)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_DATA.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className={`py-20 bg-brand-bg border-t border-slate-200 ${className}`}>
      {/* JSON-LD Schema.org for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto mt-3.5 h-1 w-12 rounded-full bg-[#F21E26]" />
            <p className="mt-4 text-base text-slate-600">
              Clear, reliable answers to the most common questions regarding TCS parcel tracking, CN numbers, and courier delivery procedures.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:border-slate-300 transition-all"
              >
                <QuestionHeading className="m-0">
                  <button
                    type="button"
                    onClick={() => toggleQuestion(index)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-base sm:text-lg text-slate-900 flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-brand-red shrink-0" />
                      <span>{item.question}</span>
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-brand-light-red text-brand-red" : ""
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>
                </QuestionHeading>

                <div
                  className={
                    isOpen
                      ? "px-5 sm:px-6 pb-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 animate-in fade-in duration-150"
                      : "hidden"
                  }
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
