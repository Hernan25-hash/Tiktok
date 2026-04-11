import React from "react";

export default function Content() {
  return (
    <section
      id="content-section"
      className="relative flex flex-col items-center justify-center w-screen h-screen px-4 text-center text-white bg-center bg-no-repeat bg-cover md:px-6"
      style={{ backgroundImage: `url('/background/tiktok.jpg')` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-lg mt-20 md:max-w-xl">
        {/* Title */}
        <h1 className="mb-4 text-3xl font-extrabold md:text-4xl lg:text-5xl drop-shadow-xl">
          My Top Picks
        </h1>

        {/* Subtitle */}
        <p className="mb-6 text-sm md:text-base opacity-90">
          Sharing some apps & experiences I've been trying lately 👇
        </p>

        {/* Image */}
        <img
          src="/games/g63.png"
          alt="featured app"
          className="w-40 mb-6 shadow-2xl md:w-56 lg:w-64 rounded-xl"
        />

        {/* Button (soft CTA) */}
        <a
          href="https://g63slot.com/?pid=1918406165"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2 mb-6 text-base font-semibold text-white transition-transform duration-300 transform bg-blue-500 rounded-full shadow-xl md:px-8 md:py-3 md:text-lg hover:scale-105"
        >
          Check it out
        </a>

        {/* Disclaimer */}
        <p className="max-w-md mt-4 text-xs opacity-70">
          For entertainment purposes only. No guaranteed results. 18+ only.
        </p>
      </div>
    </section>
  );
}
