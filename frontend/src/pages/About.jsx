import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";

function About() {
  return (
    <div className="overflow-hidden">

      {/* HERO STATEMENT */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-24">
        <div className="max-w-3xl">
          <Title text_1="ABOUT" text_2="US" />
          <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-light leading-tight text-[#1f1f1f]">
            We design a shopping experience that values{" "}
            <span className="font-semibold">quality, clarity,</span> and{" "}
            <span className="font-semibold">trust</span>.
          </h2>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mt-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-6 text-gray-600 leading-relaxed">
          <p>
            Our platform was created with a simple belief — online shopping
            should feel effortless, transparent, and dependable.
          </p>
          <p>
            Instead of overwhelming customers with endless options, we focus
            on thoughtfully selected products that balance durability, modern
            design, and everyday usefulness.
          </p>
          <p>
            From the first click to final delivery, every interaction is
            carefully considered to build confidence and long-term trust.
          </p>
        </div>

        <div className="relative">
          <img
            src={assets.about_img}
            alt="Our story"
            className="w-full rounded-3xl object-cover"
          />
          <div className="absolute -bottom-6 -left-6 w-full h-full rounded-3xl bg-[#f4f4f4] -z-10" />
        </div>
      </section>

      {/* MISSION HIGHLIGHT */}
      <section className="mt-32 bg-[#1f1f1f] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
          <div className="max-w-3xl">
            <p className="text-xs tracking-widest opacity-70 mb-6">
              OUR MISSION
            </p>
            <h3 className="text-3xl md:text-4xl font-light leading-snug">
              To make online shopping{" "}
              <span className="font-semibold">simple, reliable,</span> and{" "}
              <span className="font-semibold">rewarding</span> — without
              compromise.
            </h3>
          </div>
        </div>
      </section>

      {/* WHY US – BRAND PILLARS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mt-32">
        <div className="mb-20">
          <Title text_1="WHY" text_2="CHOOSE US" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          
          <div>
            <p className="text-xs tracking-widest text-gray-400 mb-4">01</p>
            <h4 className="text-lg font-medium text-[#1f1f1f] mb-3">
              Thoughtful Quality
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Every product is evaluated for durability, performance, and
              long-term value before reaching our store.
            </p>
          </div>

          <div>
            <p className="text-xs tracking-widest text-gray-400 mb-4">02</p>
            <h4 className="text-lg font-medium text-[#1f1f1f] mb-3">
              Effortless Experience
            </h4>
            <p className="text-gray-600 leading-relaxed">
              A seamless interface, secure checkout, and fast processing
              designed to save time and remove friction.
            </p>
          </div>

          <div>
            <p className="text-xs tracking-widest text-gray-400 mb-4">03</p>
            <h4 className="text-lg font-medium text-[#1f1f1f] mb-3">
              Human Support
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Responsive customer care that values clarity, empathy, and
              real solutions — every time.
            </p>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mt-36 mb-24">
        <NewsLetterBox />
      </section>

    </div>
  );
}

export default About;
