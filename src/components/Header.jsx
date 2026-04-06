import React, { useState, useEffect } from "react";

export default function Header() {
  const [active, setActive] = useState("Home");

  const navItems = [
    { name: "Home", id: "content-section" },
    { name: "About", id: "about-section" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry that's actually intersecting the most
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          const section = navItems.find(
            (s) => s.id === visibleSections[0].target.id,
          );
          if (section) setActive(section.name);
        }
      },
      {
        threshold: Array.from({ length: 101 }, (_, i) => i / 100), // 0 to 1 in 0.01 steps
      },
    );

    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => {
      navItems.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const handleClick = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full flex items-center justify-between px-6 md:px-12 py-4 z-50">
      {/* Logo */}
      <img
        src="/images/logo.png"
        alt="Logo"
        className="w-16 h-16 object-contain"
      />

      {/* Navigation Buttons */}
      <nav className="flex space-x-6">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => handleClick(item.id)}
            className={`text-lg md:text-xl font-semibold transition-colors duration-300 hover:text-green-500 ${
              active === item.name ? "text-green-500" : "text-white"
            }`}
          >
            {item.name}
          </button>
        ))}
      </nav>
    </header>
  );
}
