import React from "react";

export default function Footer() {
  return (
    <div className="flex flex-col items-center justify-center mt-8 space-y-2 md:space-y-0 md:flex-row md:space-x-4 text-center">
      {/* Accredited Text */}
      <p className="text-white text-sm md:text-base font-medium">
        Accredited by
      </p>

      {/* PAGCOR Logo */}
      <img
        src="/games/PAGCOR-Logo.png"
        alt="PAGCOR Logo"
        className="h-10 md:h-12 object-contain"
      />

      {/* Legitimacy Sentence */}
      <p className="text-white text-sm md:text-base font-light mt-2 md:mt-0">
        Certified and regulated for fair gaming
      </p>
    </div>
  );
}
