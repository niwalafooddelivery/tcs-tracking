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
      "To track your TCS parcel online, enter your 10 to 13-digit Consignment Note (CN) number into the search bar at the top of this page (without spaces, hyphens, or the 'CN' prefix) and click 'Track Shipment'. You can track a single parcel or up to 5 CN numbers separated by commas to view current status, origin and destination cities, and recorded checkpoint scans.",
  },
  {
    question: "What is a TCS CN number?",
    answer:
      "A TCS CN number (Consignment Number) is the unique tracking reference assigned to every parcel, document, or Cash on Delivery (COD) package when booked at a TCS Express Centre or picked up by a rider. Typically 10 to 13 numeric digits long (sometimes spanning 8 to 15 alphanumeric characters for corporate shipments), it links your package barcode to every hub and delivery scan.",
  },
  {
    question: "Where can I find my tracking number?",
    answer:
      "You can find your TCS tracking number on the printed Air Waybill (AWB) booking receipt under 'Consignment Note No.' or below the barcode, in the automated SMS or WhatsApp alert sent to your phone, or inside the shipping details of your Daraz or e-commerce order once dispatched.",
  },
  {
    question: "How can I check TCS delivery status?",
    answer:
      "Submit your CN number on tcstracking.org or the Track Shipment page to view the latest recorded courier status, including Shipment Booked, Shipment Picked Up, In Transit, Arrived at Destination Hub, Out for Delivery, or Delivered with Proof of Delivery (POD) details when returned by the courier gateway.",
  },
  {
    question: "What does In Transit mean?",
    answer:
      "In Transit means your parcel has cleared the origin booking hub and is actively traveling between sorting facilities—such as between Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, or Peshawar—via road linehaul trucks or domestic air express cargo toward the destination city.",
  },
  {
    question: "What does Out for Delivery mean?",
    answer:
      "Out for Delivery means your package has arrived at the local TCS delivery center serving your area and has been assigned to a courier rider for doorstep delivery today. If it is a Cash on Delivery (COD) parcel, keep the exact invoice amount ready.",
  },
  {
    question: "Why is my TCS tracking number not working?",
    answer:
      "Common reasons include typing a store Order ID instead of the TCS CN number, leaving spaces/letters like 'CN' in the input, or checking too soon after drop-off. Newly booked parcels often take 2 to 6 hours to show their initial intake scan online. If no record appears after 12 to 24 hours, verify the digit-by-digit receipt with the sender.",
  },
  {
    question: "How long does TCS delivery take?",
    answer:
      "Delivery duration depends on the service tier and route distance. Within Pakistan, TCS Overnight Express typically delivers in 1 to 2 working days between major cities, Same Day service delivers intra-city on the booking date, and Economy or Overland Cargo generally takes 3 to 5 working days. Remote towns, weekends, public holidays, and severe weather can add transit time.",
  },
  {
    question: "Can I track an international shipment?",
    answer:
      "Yes. International parcels sent via TCS International Express (such as shipments to the UAE, UK, USA, Saudi Arabia, or Canada) can be tracked using their assigned international consignment or air waybill number. International tracking timelines reflect export hub processing, customs brokerage clearance, and destination handover scans.",
  },
  {
    question: "What should I do if my parcel is delayed?",
    answer:
      "If a status has not updated for more than 48 working hours or shows a failed delivery attempt, first check the latest checkpoint remarks for address issues or branch hold notices. Then contact official TCS Customer Care on UAN 111-123-456 (+92 21 111-123-456 in Pakistan, +971 600 565651 in UAE) or email customercare@tcs.com.pk with your CN number.",
  },
  {
    question: "Can I track a TCS parcel by mobile number without a CN number?",
    answer:
      "This independent tracking portal requires a CN number and does not query by personal phone numbers for privacy reasons. However, if you lost your receipt, you can check shipments linked to your booking phone number through the official TCS Express mobile app (via OTP verification) or by calling the official TCS helpline 111-123-456.",
  },
  {
    question: "How do I track a Daraz or online store order shipped through TCS?",
    answer:
      "A Daraz Order ID and a TCS CN number are separate codes. Open your Daraz or store order details once the order status changes to 'Shipped' to copy the courier tracking number (or check your dispatch SMS), then enter that TCS CN number here to view hub-by-hub transit scans.",
  },
  {
    question: "What does Closed on Arrival, Delivery Attempt Failed, or Returned to Shipper mean?",
    answer:
      "'Closed on Arrival' usually means the shipment reached the local branch after business hours or awaited dispatch and will move on the next working day. 'Delivery Attempt Failed' happens when the rider could not reach the consignee or premises were locked. 'Returned to Shipper (RTS)' means the parcel is heading back to the sender after repeated failed attempts or refusal.",
  },
  {
    question: "What is the official TCS helpline and customer support contact?",
    answer:
      "tcstracking.org is an independent information portal and does not operate courier vans or branches. For physical parcel rerouting, COD complaints, or branch pickup, contact official TCS Pakistan Customer Care at UAN 111-123-456, email customercare@tcs.com.pk, or visit www.tcsexpress.com.",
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
              Clear answers to common questions on TCS parcel tracking, CN numbers, Daraz COD orders, delivery statuses, and official helpline support.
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
