import React from "react";
import Image from "next/image";

const slides = [
  {
    src: "/images/courier-delivery.jpg",
    alt: "Courier in a red uniform handing a parcel to a customer",
    title: "Doorstep Delivery",
    description: "A smooth handover from sender to receiver.",
  },
  {
    src: "/images/red-delivery-van.jpg",
    alt: "White delivery van with red accents outside a logistics warehouse",
    title: "Courier Network",
    description: "Parcels moving through a connected delivery network.",
  },
  {
    src: "/images/parcel-sorting.jpg",
    alt: "Warehouse staff in red uniforms sorting parcels on a conveyor",
    title: "Parcel Sorting",
    description: "Organized handling at every shipment stage.",
  },
  {
    src: "/images/parcel-packing.jpg",
    alt: "Shipping boxes and packing supplies at a logistics work station",
    title: "Safe Packaging",
    description: "Careful preparation before dispatch.",
  },
];

export default function LogisticsCarousel() {
  const items = [...slides, ...slides];

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 border-y border-red-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
            From Pickup to Your Doorstep
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Explore the key moments in a typical courier and parcel delivery journey.
          </p>
          <div className="mt-5 h-1 w-20 rounded-full bg-red-600" />
        </div>

        <div className="logistics-marquee" aria-label="Courier and parcel delivery image carousel">
          <div className="logistics-marquee-track">
            {items.map((item, index) => (
              <article className="logistics-slide" key={`${item.title}-${index}`}>
                <div className="relative h-52 overflow-hidden rounded-2xl bg-slate-100 sm:h-60">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 82vw, 390px"
                    priority={index === 0}
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 pt-12">
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-white/85">{item.description}</p>
                  </div>
                  <div className="absolute left-4 top-4 h-1 w-12 rounded-full bg-red-600 shadow" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
