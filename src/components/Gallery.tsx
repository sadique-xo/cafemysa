"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const galleryItems = [
  {
    label: "Indoor Garden Seating",
    span: "col-span-2 row-span-2",
    image: "/images/Ambiance/cafe-mysa-indoor-garden-seating.jpg",
    alt: "Indoor garden seating area with hanging greenery and warm lights",
  },
  {
    label: "The Iconic Counter",
    span: "col-span-1 row-span-1",
    image: "/images/Ambiance/cafe-mysa-teal-counter-wide.jpg",
    alt: "Signature teal counter with Mysa branding",
  },
  {
    label: "Steamed Perfection",
    span: "col-span-1 row-span-1",
    image: "/images/Food/steamed-dumplings-closeup.jpg",
    alt: "Steamed dumplings in bamboo basket",
  },
  {
    label: "Barista at Work",
    span: "col-span-1 row-span-1",
    image: "/images/People/barista-making-espresso.jpg",
    alt: "Barista crafting espresso at the Cafe Mysa counter",
  },
  {
    label: "Terrace Vibes",
    span: "col-span-1 row-span-1",
    image: "/images/Ambiance/cafe-mysa-terrace-seating.jpg",
    alt: "Open terrace seating area with hanging plants",
  },
  {
    label: "The Cozy Corner",
    span: "col-span-2 row-span-1",
    image: "/images/People/guest-reading-book-in-cafe.jpg",
    alt: "Guest reading a book in the cozy corner of Cafe Mysa",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-3 text-sm font-medium tracking-[0.2em] uppercase text-primary">
            The Experience
          </p>
          <h2 className="font-display text-4xl font-bold text-charcoal md:text-5xl">
            Step Inside
          </h2>
          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-secondary" />
        </motion.div>

        <div className="mt-16 grid auto-rows-[200px] grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[220px]">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl ${item.span}`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes={
                  item.span.includes("col-span-2")
                    ? "(max-width: 768px) 100vw, 50vw"
                    : "(max-width: 768px) 50vw, 25vw"
                }
              />

              {/* Inner shadow for depth */}
              <div className="absolute inset-0 shadow-[inset_0_2px_12px_rgba(0,0,0,0.15)] rounded-2xl pointer-events-none" />
              {/* Hover overlay with label */}
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="p-4 text-sm font-medium text-white">
                  {item.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
