import React from "react";

export default function About() {
  return (
    <section
      id="about-section"
      className="relative flex flex-col items-center justify-center w-screen h-screen px-4 text-center text-white bg-center bg-no-repeat bg-cover md:px-6"
      style={{ backgroundImage: `url('/background/tiktok2.jpg')` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-3xl">
        {/* Title */}
        <h1 className="mb-4 text-4xl font-extrabold md:text-5xl lg:text-6xl drop-shadow-xl">
          My Experience with G63
        </h1>

        {/* Description */}
        <p className="mb-6 text-base md:text-lg lg:text-xl opacity-90 drop-shadow-md">
          I’ve tried a lot of different mobile experiences, but this one really
          stood out for me. Smooth, engaging, and something I keep coming back
          to whenever I want to unwind.
        </p>

        {/* Additional Text */}
        <p className="max-w-xl text-sm md:text-base opacity-80">
          Everyone has their own preferences, but this is just something I
          personally enjoyed. If you're curious, feel free to explore and see it
          for yourself.
        </p>

        {/* Soft CTA */}
        <p className="mt-6 text-lg font-semibold text-blue-400 md:text-xl drop-shadow-lg">
          Discover something new today 👀
        </p>

        {/* Disclaimer */}
        <p className="max-w-md mt-4 text-xs opacity-60">
          For entertainment purposes only. No guaranteed results. 18+ only.
        </p>
      </div>
    </section>
  );
}
