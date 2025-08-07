"use client";

import React from "react";
import CosmicBackground from "./components/CosmicBackground";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import TargetAudienceSection from "./components/TargetAudienceSection";
import ProblemSolutionSection from "./components/ProblemSolutionSection";
import FooterSection from "./components/FooterSection";

const LandingPage: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden overflow-y-auto cosmic-scrollbar w-full max-w-full">
      <CosmicBackground />

      <div className="relative z-20 w-full max-w-full overflow-x-hidden">
        <Navigation />
        <HeroSection />
        <AboutSection />
        <ProblemSolutionSection />
        <TargetAudienceSection />
        <FooterSection />
      </div>
    </div>
  );
};

export default LandingPage;
