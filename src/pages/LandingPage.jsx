import React from "react";
import Header from "../components/Header";
import Content from "../components/Content";
import About from "../components/About";

export default function LandingPage() {
  return (
    <div className="h-screen w-screen overflow-y-scroll snap-y snap-mandatory font-sans relative">
      {/* Header with logo + nav buttons */}
      <Header />
      {/* Main Sections */}
      <Content /> {/* id="content-section" */}
      <About /> {/* id="about-section" */}
      {/* Footer is now inside Content, no separate Footer here */}
    </div>
  );
}
