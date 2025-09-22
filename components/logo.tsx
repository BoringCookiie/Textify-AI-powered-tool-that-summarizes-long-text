"use client"

import { motion } from "framer-motion"

export function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Background circle with gradient */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="15" fill="url(#logoGradient)" className="drop-shadow-lg" />
        {/* Text/Document icon */}
        <rect x="8" y="10" width="16" height="2" rx="1" fill="white" opacity="0.9" />
        <rect x="8" y="14" width="12" height="2" rx="1" fill="white" opacity="0.7" />
        <rect x="8" y="18" width="8" height="2" rx="1" fill="white" opacity="0.5" />
        {/* Arrow indicating summarization */}
        <path
          d="M20 16L22 14L20 12"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.8"
        />
      </svg>
    </motion.div>
  )
}
