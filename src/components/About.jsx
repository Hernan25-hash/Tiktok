import React, { useState, useEffect, useRef } from "react";

// Array of images for G63 promotion
const images = [
  "/about/s2.jpg",
  "/about/s3.jpeg",
  "/about/s4.jpg",
  "/about/s5.jpeg",
  "/about/s6.jpg",
  "/about/s7.jpeg",
  "/about/s8.webp",
];

export default function About() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Handle left/right arrow clicks
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <section
      id="about-section"
      className="h-screen w-screen flex flex-col items-center justify-center text-white text-center px-4 md:px-6 bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url('/background/tiktok2.jpg')` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center max-w-5xl w-full">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 drop-shadow-xl">
          G63 – The Ultimate Scatter Game
        </h1>
        <p className="text-base md:text-lg lg:text-xl opacity-90 drop-shadow-md mb-6">
          Experience the thrill of G63! Spin, win, and enjoy endless fun with a
          seamless online gaming experience. Join now and dominate the
          leaderboard!
        </p>

        {/* Carousel Container */}
        <div className="relative w-full flex items-center justify-center">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="hidden md:flex absolute left-0 z-20 h-12 w-12 md:h-16 md:w-16 items-center justify-center bg-black/40 rounded-full hover:bg-black/60 transition text-white text-xl md:text-2xl"
          >
            &#10094;
          </button>

          {/* Image Display */}
          <div
            ref={carouselRef}
            className="flex overflow-hidden w-full max-w-5xl rounded-xl shadow-2xl relative"
          >
            {images.map((img, index) => (
              <div
                key={index}
                className={`flex-shrink-0 w-full transition-transform duration-700 ease-in-out`}
                style={{
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
              >
                <img
                  src={img}
                  alt={`G63 Preview ${index + 1}`}
                  className="w-full h-48 md:h-64 lg:h-72 object-cover rounded-xl"
                />
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="hidden md:flex absolute right-0 z-20 h-12 w-12 md:h-16 md:w-16 items-center justify-center bg-black/40 rounded-full hover:bg-black/60 transition text-white text-xl md:text-2xl"
          >
            &#10095;
          </button>
        </div>

        {/* Call-to-action */}
        <p className="mt-6 text-lg md:text-xl lg:text-2xl font-semibold text-green-500 drop-shadow-lg">
          Spin, win, and dominate the leaderboard with G63!
        </p>
      </div>
    </section>
  );
}
