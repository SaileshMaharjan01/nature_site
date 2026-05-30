"use client";

import React, { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = ["Home", "Voyages", "Worlds", "Innovation", "Plan Launch"];

  return (
    <nav className="fixed top-4 left-0 right-0 px-8 lg:px-16 z-50 flex items-center justify-between">
      {/* Left Logo */}
      <div className="w-12 h-12 liquid-glass rounded-full flex items-center justify-center text-white font-heading italic text-2xl lowercase cursor-pointer">
        a
      </div>

      {/* Center Links - Desktop */}
      <div className="hidden md:flex items-center liquid-glass rounded-full px-1.5 py-1.5 gap-1">
        {navLinks.map((link) => (
          <Link
            key={link}
            href="#"
            className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors"
          >
            {link}
          </Link>
        ))}
        <button className="bg-white text-black rounded-full px-4 py-2 text-sm font-medium font-body flex items-center gap-1 hover:bg-white/90 transition-colors whitespace-nowrap">
          Claim a Spot <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden w-12 h-12 liquid-glass rounded-full flex items-center justify-center text-white z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Right Spacer - Desktop */}
      <div className="w-12 h-12 hidden md:block" />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-8 right-8 liquid-glass rounded-[2rem] p-8 flex flex-col gap-6 z-40"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link}
                  href="#"
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-heading italic text-white/90 hover:text-white transition-colors"
                >
                  {link}
                </Link>
              ))}
            </div>
            <button className="bg-white text-black rounded-full px-6 py-3 text-sm font-medium font-body flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
              Claim a Spot <ArrowUpRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
