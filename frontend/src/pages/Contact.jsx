import React from "react";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";
import Title from "../components/Title";

function Contact() {
  return (
    <div className="overflow-hidden">

      {/* INTRO */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-24">
        <div className="max-w-3xl">
          <Title text_1="CONTACT" text_2="US" />
          <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-light leading-tight text-[#1f1f1f]">
            Let’s start a conversation —{" "}
            <span className="font-semibold">we’re here to help.</span>
          </h2>
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mt-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* IMAGE */}
        <div className="relative">
          <img
            src={assets.contact_img}
            alt="Contact us"
            className="w-full rounded-3xl object-cover"
          />
          <div className="absolute -top-6 -right-6 w-full h-full rounded-3xl bg-[#f4f4f4] -z-10" />
        </div>

        {/* INFO */}
        <div className="space-y-10 text-gray-600">

          {/* Store */}
          <div>
            <p className="text-xs tracking-widest text-gray-400 mb-3">
              OUR STORE
            </p>
            <p className="leading-relaxed">
              Office 3A, Main Commercial Area <br />
              Karachi, Pakistan
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs tracking-widest text-gray-400 mb-3">
              CONTACT DETAILS
            </p>
            <p className="leading-relaxed">
              Phone: +92 320 2723443 <br />
              Email: support@forever.com
            </p>
          </div>

          {/* Careers */}
          <div>
            <p className="text-xs tracking-widest text-gray-400 mb-3">
              CAREERS
            </p>
            <p className="leading-relaxed max-w-md">
              Join our growing team and help us shape a better online shopping
              experience through thoughtful design and meaningful work.
            </p>
          </div>

          {/* CTA */}
          <div className="pt-4">
            <button className="group relative px-10 py-3 text-xs tracking-widest font-medium text-white bg-[#1f1f1f] overflow-hidden">
              <span className="relative z-10">EXPLORE JOBS</span>
              <span className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </button>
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

export default Contact;
