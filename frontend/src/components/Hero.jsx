import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";

const words = ["Think.", "Pattern.", "Solve.", "Master."];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* The hero used to autoplay a 5.9 MB screen recording here, sitting
          under an 80 percent opaque overlay, so almost none of it was ever
          visible. On the mobile data this site is meant to serve, that was
          the single heaviest thing on the page. The file is kept at
          frontend/media/hero-bg.mp4, outside public, so it stays in the repo
          without being copied into every deployment.

          What replaces it is a node lattice drawn in SVG: on brand for the
          name, under two kilobytes, resolution independent, and static, so
          it costs nothing to render. */}
      <div className="absolute inset-0 bg-[#0B1220] z-10" />
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-10 opacity-[0.18]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="node-lattice"
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M36 36 L108 36 M36 36 L36 108 M36 36 L108 108"
              stroke="#2563EB"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="36" cy="36" r="2.5" fill="#14B8A6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#node-lattice)" />
      </svg>

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F8FAFC] to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/[0.07] border border-white/20 rounded-full px-4 py-2 mb-8"
        >
          <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span className="text-white/80 text-sm font-medium">
            Arrays and hashing, seven problems
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
        >
          Stop memorizing.
          <br />
          <span className="text-[#2563EB]">Start thinking.</span>
        </motion.h1>

        {/* Alternating Words */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-3 mb-6 flex-wrap"
        >
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              whileHover={{ scale: 1.15, color: "#2563EB" }}
              className="text-2xl md:text-3xl font-semibold text-white/70 cursor-default transition-colors duration-200"
            >
              {word}
            </motion.span>
          ))}
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Neuronode teaches you to recognize algorithm patterns through Socratic
          guidance, not solutions. Built for engineers who want to actually
          understand DSA, not just pass interviews.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <Link
            to="/signup"
            className="group flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25 hover:-translate-y-0.5"
          >
            Start learning free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/learn"
            className="group flex items-center gap-2 bg-white/[0.07] hover:bg-white/[0.14] border border-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300"
          >
            <Play className="w-4 h-4" />
            See how it works
          </Link>
        </motion.div>

        {/* Social proof */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-8 text-white/40 text-sm"
        >
          No credit card required · Free forever for core features
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
