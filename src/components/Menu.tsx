"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

const menuItems = [
  {
    name: "Deep Dish NY Pizza",
    description: "A perfect blend of pizza meets lasagna",
    price: "₹350",
    tag: "Popular",
    image: "/images/Food/veg-pizza-on-wooden-board.jpg",
    alt: "Deep dish pizza on wooden board",
  },
  {
    name: "Cappuccino",
    description: "Crafted with precision, served with love",
    price: "₹180",
    tag: "Signature",
    image: "/images/Drinks/latte-art-coffee.jpg",
    alt: "Cappuccino with intricate latte art",
  },
  {
    name: "Chicken Satay",
    description: "A must-try, every single time",
    price: "₹320",
    tag: null,
    image: "/images/Food/chilli-stir-fry-with-noodles.jpg",
    alt: "Chilli chicken with stir-fried noodles",
  },
  {
    name: "Strawberry Matcha Frappe",
    description: "Our most talked-about drink",
    price: "₹280",
    tag: "Trending",
    image: "/images/Food/stuffed-bruschetta-with-iced-coffee.jpg",
    alt: "Stuffed bruschetta served with iced coffee",
  },
  {
    name: "Pizza Bomba",
    description: "Bold flavors, zero compromises",
    price: "₹310",
    tag: null,
    image: "/images/Food/burgers-trio-overhead.jpg",
    alt: "Trio of gourmet burgers with fries",
  },
  {
    name: "Afghani Chicken Tikka Wrap",
    description: "Smoky, spicy, irresistible",
    price: "₹260",
    tag: null,
    image: "/images/Food/sub-sandwich-with-coleslaw.jpg",
    alt: "Loaded sub sandwich with coleslaw and fries",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-white py-16 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="mb-3 text-sm font-medium tracking-[0.2em] uppercase text-primary">
            What We Serve
          </p>
          <h2 className="font-display text-4xl font-bold text-charcoal md:text-5xl">
            Our Favorites
          </h2>
          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-secondary" />
          <p className="mx-auto mt-4 max-w-lg text-body">
            From handcrafted coffee to bold continental dishes — a taste of
            everything that makes Mysa special.
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-charcoal/5 bg-cream transition-all hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Gold accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-secondary scale-x-0 transition-transform duration-300 group-hover:scale-x-100 z-10" />
              {/* Food image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Tag */}
                {item.tag && (
                  <span className="absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-primary">
                    {item.tag}
                  </span>
                )}
              </div>

              <div className="flex items-start justify-between gap-3 p-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-charcoal">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-body">{item.description}</p>
                </div>
                <span className="shrink-0 font-display text-lg font-bold text-primary">
                  {item.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-8 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-white"
          >
            View Full Menu
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
