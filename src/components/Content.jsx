import React from "react";
import Footer from "./Footer"; // Footer is now inside the section

export default function Content() {
  return (
    <section
      id="content-section" // <-- Added ID for navigation
      className="h-screen w-screen flex flex-col items-center justify-center text-white text-center px-4 md:px-6 bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url('/background/tiktok.jpg')` }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center max-w-lg md:max-w-xl w-full mt-20">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 drop-shadow-xl">
          Games
        </h1>

        {/* Main Game Image (smaller) */}
        <img
          src="/games/g63.png"
          alt="G63 Game"
          className="w-40 md:w-56 lg:w-64 mb-6 rounded-xl shadow-2xl"
        />

        {/* Play Now Button - Green, Floating, Gap from Logo */}
        <a
          href="https://g63slot.com/?pid=1918406165"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-6 md:px-8 py-2 md:py-3 rounded-full text-base md:text-lg font-bold shadow-2xl mb-8
                     transform transition-transform duration-300 animate-bounce"
        >
          Play Here
        </a>

        {/* Inline Footer */}
        <Footer />
      </div>
    </section>
  );
}
