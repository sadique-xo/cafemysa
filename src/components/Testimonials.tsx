"use client";

import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

const reviews = [
  {
    text: "We enjoyed the food, drinks, ambience and most importantly the service. The staff was really courteous and attentive. Will definitely visit again!",
    author: "Ayush Kumar",
    rating: 5,
  },
  {
    text: "The place was really cool, lovely music and pretty decent vibe. Deep dish pizza and the matcha frappe were absolutely divine. A must-visit!",
    author: "Kishor Austin",
    rating: 5,
  },
  {
    text: "Deep dish pizza, spring rolls, salads and calzones — food favourites! The ambience is perfect for a date night or a chill evening with friends.",
    author: "Warren Wayne Dupratt",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="h-4 w-4 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-gradient-to-b from-cream via-white to-cream py-16 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="mb-3 text-sm font-medium tracking-[0.2em] uppercase text-primary">
            Testimonials
          </p>
          <h2 className="font-display text-4xl font-bold text-charcoal md:text-5xl">
            What People Are Saying
          </h2>
          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-secondary" />
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5">
            <svg
              className="h-5 w-5 text-amber-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-semibold text-charcoal">
              4.4 from 1,275+ reviews on Google
            </span>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.div
              key={review.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative rounded-2xl border border-charcoal/5 bg-cream p-8"
            >
              {/* Quote mark */}
              <svg
                className="absolute top-6 right-6 h-10 w-10 text-primary/10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>

              <Stars count={review.rating} />
              <p className="mt-4 text-body leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {review.author[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-charcoal">
                    {review.author}
                  </p>
                  <p className="text-xs text-body">Google Review</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
