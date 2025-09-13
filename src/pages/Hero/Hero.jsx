import { useState, useEffect } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "@/assets/css/tomorrow.css";
import Meteors from "@/components/ui/meteors";
import PortfolioPage from "@/pages/About/About";
import SparklesText from "@/components/ui/sparkles-text";
import { FlipWords } from "@/components/ui/flip-words";

// Grid Background
const GridBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,transparent_0%,black)]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
          className="absolute inset-0"
        >
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <rect
              width="40"
              height="40"
              fill="none"
              stroke="white"
              strokeWidth="0.5"
              className="opacity-40 animate-gridPulse"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </div>
  );
};

export default function Hero() {
  const words = [
    "Front-end Developer & UI/UX Enthusiast",
    "JavaScript Developer",
    "Learning Back-end",
    "GitHub",
  ];

  const [code] = useState(`
const profile = {
    name: 'Asfandyar Khan',
    title: 'Front-end Developer | Problem Solver',
    skills: [
        'React', 'NextJS', 'Javascript', 'Tailwind CSS',
        'Responsive designer','Front-end development',
        'HTML', 'CSS',
    ],
    hardWorker: true,
    quickLearner: true,
    problemSolver: true,
    yearsOfExperience: 1, 
    hireable: function() {
        return (
            this.hardWorker &&
            this.problemSolver &&
            this.skills.length >= 5 &&
            this.yearsOfExperience >= 8
        );
    }
};
  `);

  useEffect(() => {
    Prism.highlightAll();

    const style = document.createElement("style");
    style.textContent = `
      @keyframes gridPulse {
        0%, 100% { opacity: 0.1; }
        50% { opacity: 0.3; }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, [code]);

  return (
    <>
      <main className="bg-[#020617] text-white min-h-screen">
        <section className="relative flex items-center justify-center min-h-screen px-4 py-10 sm:px-6 lg:px-8 md:py-16">
          {/* Background */}
          <GridBackground />
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Meteors number={10} />
          </div>

          {/* Main content container */}
          <div className="container relative z-10 flex flex-col items-center justify-between py-8 mx-auto lg:flex-row md:py-10 lg:py-12">
            {/* Left Side */}
            <div className="relative w-full mb-12 text-center lg:w-1/2 lg:mb-0 animate__animated animate__fadeInLeft lg:text-left">
              {/* Welcome Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-2 mb-6 border rounded-full sm:px-4 bg-gray-800/50 backdrop-blur-sm border-gray-700/50 sm:mb-8">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-gray-300 sm:text-sm">
                  Welcome to my universe
                </span>
              </div>

              {/* Name */}
              <h1 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                <SparklesText text="Hello" /> I&apos;m
                <span className="gradient-text"> Asfandyar Khan</span>
              </h1>

              {/* Role */}
              <div className="inline-flex items-center gap-2 px-3 py-2 mb-6 border sm:gap-3 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-500/10 to-teal-500/10 border-blue-500/20">
                <i className="text-sm text-blue-400 fas fa-rocket sm:text-base"></i>
                <FlipWords
                  className="text-base font-medium text-blue-400 sm:text-lg"
                  words={words}
                />
              </div>

              {/* Description */}
              <p className="max-w-lg mx-auto mb-6 text-sm sm:text-base md:text-lg text-gray-300/90 lg:mx-0">
                JavaScript lover 🚀 | Crafting frameworks | Responsive Designs | and coding the future 💻✨
              </p>

              {/* Buttons */}
              <div className="flex flex-col justify-center gap-4 sm:flex-row sm:gap-6 lg:justify-start">
                <a
                  href="https://github.com/asfandyar97"
                  className="px-6 py-3 font-medium text-white transition sm:px-8 sm:py-4 rounded-xl bg-gradient-to-r from-blue-500 to-teal-400 hover:scale-105"
                >
                  Learn More
                </a>
                <a
                  href="#"
                  className="px-6 py-3 text-gray-300 transition bg-gray-800 border border-gray-600 sm:px-8 sm:py-4 rounded-xl hover:text-white hover:scale-105"
                >
                  Get Resume
                </a>
              </div>
            </div>

            {/* Right Side - Code Window */}
            <div className="w-full lg:w-1/2 animate__animated animate__fadeInDown">
              <div className="max-w-full overflow-x-auto gradient-border rounded-xl">
                <div className="code-window bg-[#091121]">
                  <div className="flex items-center window-header">
                    <div className="bg-red-500 window-dot"></div>
                    <div className="bg-yellow-500 window-dot"></div>
                    <div className="bg-green-500 window-dot"></div>
                    <span className="flex items-center gap-1 ml-2 text-sm text-gray-400">
                      <i className="fas fa-code"></i> developer.js
                    </span>
                  </div>
                  <pre className="p-4 overflow-x-auto text-sm language-javascript sm:text-base">
                    <code className="language-javascript">{code}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll Indicator */}
        <div className="absolute flex flex-col items-center gap-2 transform -translate-x-1/2 bottom-8 left-1/2 animate-bounce">
          <span className="flex items-center gap-2 text-sm text-gray-400">
            <i className="text-blue-400 fas fa-mouse"></i>
            About me
          </span>
          <i className="text-xl text-blue-400 fas fa-chevron-down"></i>
        </div>

        <PortfolioPage />
      </main>
    </>
  );
}
