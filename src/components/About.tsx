"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="py-16 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Text */}
          <FadeIn direction="right">
            <p className="mb-3 text-sm font-medium tracking-[0.2em] uppercase text-primary">
              Our Story
            </p>
            <h2 className="font-display text-4xl font-bold text-charcoal md:text-5xl">
              The Art of{" "}
              <span className="font-accent text-5xl text-primary md:text-6xl">Mysa</span>
            </h2>
            <div className="mt-2 h-1 w-16 rounded-full bg-secondary" />
            <p className="mt-8 text-lg leading-relaxed text-body">
              &lsquo;Mysa&rsquo; is a Scandinavian word meaning the feeling of
              cozy contentment. At Cafe Mysa, we&apos;ve crafted a space where
              great food, warm ambience, and good company come together.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-body">
              Located on Bypass Road in the heart of Ranchi, we serve
              continental, Italian, Asian, and oriental cuisine alongside
              specialty coffees and handcrafted mocktails&mdash;open from early
              morning till late night.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <p className="font-display text-3xl font-bold text-charcoal">
                  4.4<span className="text-secondary">&#9733;</span>
                </p>
                <p className="text-sm text-body">Google Rating</p>
              </div>
              <div className="h-12 w-px bg-charcoal/10" />
              <div>
                <p className="font-display text-3xl font-bold text-charcoal">
                  1,275+
                </p>
                <p className="text-sm text-body">Reviews</p>
              </div>
              <div className="h-12 w-px bg-charcoal/10" />
              <div>
                <p className="font-display text-3xl font-bold text-charcoal">
                  Till 2AM
                </p>
                <p className="text-sm text-body">Open Daily</p>
              </div>
            </div>
          </FadeIn>

          {/* Image */}
          <FadeIn direction="left" delay={0.2}>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src="/images/art of mysa.webp"
                  alt="Cafe Mysa wall art with botanical leaf illustrations and teal accents"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl border-2 border-secondary/30" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
