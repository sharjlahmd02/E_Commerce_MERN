import React from "react";

function NewsLetterBox() {
  const submitHandler = (e) => {
    e.preventDefault();
  };

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="relative overflow-hidden rounded-3xl bg-[#f6f6f6] py-20 px-6 text-center">

        {/* Soft background accent */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-transparent pointer-events-none" />

        {/* Content */}
        <div className="relative max-w-2xl mx-auto">
          <p className="text-xs tracking-widest text-gray-400 mb-4">
            NEWSLETTER
          </p>

          <h3 className="text-3xl md:text-4xl font-light leading-tight text-[#1f1f1f]">
            Enjoy <span className="font-semibold">25% off</span> your first order
          </h3>

          <p className="mt-5 text-sm md:text-base text-gray-500 leading-relaxed">
            Subscribe to receive early access to new arrivals, private sales,
            and thoughtfully curated updates.
          </p>

          {/* Form */}
          <form
            onSubmit={submitHandler}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 max-w-xl mx-auto"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="w-full px-5 py-4 text-sm bg-white rounded-full outline-none focus:ring-1 focus:ring-black"
            />

            <button
              type="submit"
              className="w-full sm:w-auto px-10 py-4 text-xs tracking-widest font-medium text-white bg-[#1f1f1f] rounded-full hover:bg-black transition"
            >
              SUBSCRIBE
            </button>
          </form>

          {/* Micro copy */}
          <p className="mt-6 text-xs text-gray-400">
            No spam. Only quality updates.
          </p>
        </div>
      </div>
    </section>
  );
}

export default NewsLetterBox;
