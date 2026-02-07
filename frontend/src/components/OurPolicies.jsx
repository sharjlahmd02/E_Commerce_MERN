import React from "react";
import { assets } from "../assets/assets";

function OurPolicies() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          
          {/* CARD 1 */}
          <div className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition duration-300">
            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-black transition">
              <img
                src={assets.exchange_icon}
                className="w-8 group-hover:invert transition"
                alt=""
              />
            </div>
            <h3 className="text-sm md:text-base font-semibold tracking-wide text-gray-800">
              Easy Exchange
            </h3>
            <p className="text-xs md:text-sm text-gray-500 mt-2 leading-relaxed">
              Hassle-free exchange process designed for your peace of mind.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition duration-300">
            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-black transition">
              <img
                src={assets.quality_icon}
                className="w-8 group-hover:invert transition"
                alt=""
              />
            </div>
            <h3 className="text-sm md:text-base font-semibold tracking-wide text-gray-800">
              7-Day Returns
            </h3>
            <p className="text-xs md:text-sm text-gray-500 mt-2 leading-relaxed">
              Return products within 7 days with zero complications.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition duration-300">
            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-black transition">
              <img
                src={assets.support_img}
                className="w-8 group-hover:invert transition"
                alt=""
              />
            </div>
            <h3 className="text-sm md:text-base font-semibold tracking-wide text-gray-800">
              24/7 Support
            </h3>
            <p className="text-xs md:text-sm text-gray-500 mt-2 leading-relaxed">
              Our team is always available to help you anytime.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default OurPolicies;
