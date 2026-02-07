import React from "react";

function Title({ text_1, text_2 }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-light tracking-tight text-[#1f1f1f]">
        <span className="opacity-60">{text_1}</span>{" "}
        <span className="font-semibold opacity-100">{text_2}</span>
      </h2>
    </div>
  );
}

export default Title;
