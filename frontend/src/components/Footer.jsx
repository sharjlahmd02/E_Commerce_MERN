import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="mt-40 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14 text-sm">

        {/* BRAND */}
        <div className="lg:col-span-2">
          <img src={assets.logo} className="w-32 mb-6" alt="logo" />
          <p className="max-w-md text-gray-500 leading-relaxed">
            Thoughtfully curated products designed for modern living. 
            Built on quality, transparency, and a shopping experience you can trust.
          </p>
        </div>

        {/* COMPANY */}
        <div>
          <p className="text-xs tracking-widest text-gray-400 mb-6">
            COMPANY
          </p>
          <ul className="flex flex-col gap-3 text-gray-600">
            {["Home", "About Us", "Delivery", "Privacy Policy"].map((item, i) => (
              <li
                key={i}
                className="hover:text-black transition cursor-pointer w-fit"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <p className="text-xs tracking-widest text-gray-400 mb-6">
            CONTACT
          </p>
          <ul className="flex flex-col gap-3 text-gray-600">
            <li className="hover:text-black transition cursor-pointer">
              +92 320 2723443
            </li>
            <li className="hover:text-black transition cursor-pointer">
              contact@forever.com
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-200">
        <p className="py-6 text-xs text-center text-gray-500 tracking-wide">
          © 2026 E-Store — ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
}

export default Footer;
