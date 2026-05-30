"use client";

import BlurText from "@/components/BlurText";
import FadingVideo from "@/components/FadingVideo";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Film,
  Globe,
  Image as ImageIcon,
  Lightbulb,
  Play,
} from "lucide-react";

export default function Page() {
  return (
    <main className="bg-black text-white overflow-x-hidden">
      <Navbar />

      {/* SECTION 1: HERO */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
          style={{ width: "120%", height: "120%" }}
        />

        <div className="z-10 flex flex-col items-center text-center px-4 pt-24 max-w-6xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="liquid-glass rounded-full px-3 py-1 flex items-center gap-3 mb-6"
          >
            <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full">
              New
            </span>
            <span className="text-sm text-white/90 pr-3 font-body">
              Maiden Crewed Voyage to Mars Arrives 2026
            </span>
          </motion.div>

          {/* Headline */}
          <BlurText
            text="Venture Past Our Sky Across the Universe"
            className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic leading-[0.8] max-w-2xl tracking-[-4px]"
          />

          {/* Subheading */}
          <motion.p
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
          >
            Discover the universe in ways once unimaginable. Our pioneering
            vessels and breakthrough engineering bring deep-space exploration
            within reach—secure and extraordinary.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: "easeOut" }}
            className="flex items-center gap-6 mt-6"
          >
            <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white flex items-center gap-2">
              Start Your Voyage <ArrowUpRight className="w-5 h-5" />
            </button>
            <a
              href="#"
              className="text-sm font-body font-light flex items-center gap-2 hover:text-white/70 transition-colors"
            >
              View Liftoff <Play className="w-4 h-4 fill-current" />
            </a>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: "easeOut" }}
            className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8"
          >
            <div className="liquid-glass p-5 w-full max-w-55 rounded-[1.25rem] flex flex-col gap-4">
              <Clock className="w-7 h-7 text-white" />
              <div className="text-left">
                <div className="text-4xl font-heading italic tracking-[-1px] leading-none text-white">
                  34.5 Min
                </div>
                <div className="text-xs text-white font-body font-light mt-2">
                  Average Videos Watch Time
                </div>
              </div>
            </div>
            <div className="liquid-glass p-5 w-full max-w-55 rounded-[1.25rem] flex flex-col gap-4">
              <Globe className="w-7 h-7 text-white" />
              <div className="text-left">
                <div className="text-4xl font-heading italic tracking-[-1px] leading-none text-white">
                  2.8B+
                </div>
                <div className="text-xs text-white font-body font-light mt-2">
                  Users Across the Globe
                </div>
              </div>
            </div>
          </motion.div>

          {/* Partners */}
          <motion.div
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
            className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-4 px-4"
          >
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body text-center">
              Collaborating with top aerospace pioneers globally
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-8 md:gap-x-16 font-heading italic text-2xl md:text-3xl tracking-tight text-white text-center">
              <span className="flex items-center gap-2">
                Aeon <span className="opacity-30">•</span>
              </span>
              <span className="flex items-center gap-2">
                Vela <span className="opacity-30">•</span>
              </span>
              <span className="flex items-center gap-2">
                Apex <span className="opacity-30">•</span>
              </span>
              <span className="flex items-center gap-2">
                Orbit <span className="opacity-30">•</span>
              </span>
              <span className="flex items-center gap-2">Zeno</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: CAPABILITIES */}
      <section className="relative min-h-screen w-full overflow-hidden">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-10 flex flex-col min-h-screen">
          <div className="mb-auto">
            <div className="text-sm font-body text-white/80 mb-6">
              Capabilities
            </div>
            <h2 className="font-heading italic text-white text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px]">
              Production
              <br />
              evolved
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              {capabilities.map((cap, i) => (
                <div
                  key={i}
                  className="liquid-glass rounded-[1.25rem] p-6 min-h-90 flex flex-col  z-10 w-full border-y border-white/10 bg-white/5 backdrop-blur-md backdrop-saturate-150"
                >
                  <div className="flex items-start justify-between gap-4 ">
                    <div className="w-11 h-11 liquid-glass rounded-xl flex items-center justify-center text-white ">
                      {cap.icon}
                    </div>
                    <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1" />
                  <div className="mt-6">
                    <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm text-white/90 font-body font-light leading-snug max-w-[32ch]">
                      {cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const capabilities = [
  {
    title: "AI Scenery",
    description:
      "AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.",
    tags: ["Natural Context", "Photo Realism", "Infinite Settings", "Eco-Vibe"],
    icon: <ImageIcon className="w-6 h-6" />,
  },
  {
    title: "Batch Production",
    description:
      "Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.",
    tags: ["Scale Fast", "Visual Consistency", "Time Saver", "Ready to Post"],
    icon: <Film className="w-6 h-6" />,
  },
  {
    title: "Smart Lighting",
    description:
      "Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.",
    tags: [
      "Ray Tracing",
      "Physical Shadows",
      "Studio Quality",
      "Sunlight Sync",
    ],
    icon: <Lightbulb className="w-6 h-6" />,
  },
];
