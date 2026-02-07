import React from "react";
import { assets } from "../assets/assets";

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 lg:grid-cols-2 items-center gap-14">
        {/* LEFT CONTENT */}
        <div className="relative z-10">
          {/* Badge */}
          <div className="flex items-center gap-3 mb-8">
            <span className="w-10 h-[1px] bg-[#414141]/60" />
            <p className="text-[11px] md:text-xs uppercase tracking-[0.25em] font-medium text-[#414141]">
              Enjoy 30% Off Sale
            </p>
          </div>

          {/* Heading */}
          <h1 className="prata-regular text-[2.6rem] md:text-5xl lg:text-6xl leading-[1.05] text-[#1f1f1f]">
            New Season
            <br />
            <span className="block font-semibold tracking-tight">
              Essential Wear
            </span>
          </h1>

          {/* Sub Text */}
          <p className="mt-7 text-sm md:text-base leading-relaxed text-gray-500 max-w-[420px]">
            Timeless silhouettes and refined fabrics designed to elevate your
            everyday wardrobe with effortless elegance.
          </p>

          {/* CTA */}
          <div className="mt-10 flex items-center gap-8">
            <button className="relative px-9 py-3 text-xs tracking-widest font-medium text-white bg-[#1f1f1f] rounded-sm overflow-hidden group">
              <span className="relative z-10">SHOP COLLECTION</span>
              <span className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </button>

            <span className="hidden sm:block text-xs tracking-wide text-gray-400">
              Starting from $29
            </span>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center lg:justify-end">
          {/* Background Shape */}
          <div className="absolute -top-10 -right-10 w-[90%] h-[110%] bg-[#f5f5f5] rounded-3xl -z-10" />

          <img
            src={assets.hero_img}
            alt="Latest Collection"
            className="w-full max-w-md lg:max-w-lg rounded-2xl object-cover shadow-lg hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
