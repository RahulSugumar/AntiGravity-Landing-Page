import React from 'react';
import { motion } from 'framer-motion';

const LeftSection = ({ isExpanded, isCollapsed, onClick }) => {
  return (
    <motion.div
      className="h-screen relative flex items-center justify-center overflow-hidden z-10 bg-emerald-950"
      initial={{ width: '50%' }}
      animate={{
        width: isExpanded ? '100%' : isCollapsed ? '0%' : '50%',
        opacity: isCollapsed ? 0 : 1
      }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} // Custom bezier for premium feel
    >
      {/* Professional Background with Subtle Depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-950 opacity-100" />

      {/* Abstract Shapes for Texture - Professional & Subtle */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-800/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-800/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern Overlay (Optional for tech/modern feel) */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light" />

      {/* Content Container */}
      <div className="relative z-20 p-12 max-w-[640px] w-full mx-auto">

        {/* Badge - Clean & Minimal */}
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2" />
          For Homeowners
        </div>

        {/* Heading - Solid, High Contrast */}
        <h1 className="font-sans text-5xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
          Monetize Your <br />
          <span className="text-emerald-400">Unused Roof</span>
        </h1>

        {/* Subheading - Readable & Professional */}
        <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-lg">
          Transform your terrace into a consistent income stream with our zero-investment solar partnership program.
        </p>

        {/* Feature List - Clean Typography */}
        <div className="space-y-5 mb-12">
          {[
            "Zero Upfront Investment",
            "Guaranteed Monthly Rent",
            "25-Year Lease Agreement"
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-4 text-slate-200 font-medium">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/50">
                <svg className="w-3 h-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {feature}
            </div>
          ))}
        </div>

        {/* CTA Button - Professional & Tactile */}
        <button
          className="group relative px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-lg rounded-lg transition-all duration-300 shadow-lg shadow-emerald-900/20 hover:shadow-emerald-500/20 translate-y-0 hover:-translate-y-0.5"
          onClick={onClick}
        >
          <span className="flex items-center gap-2">
            Calculate Earnings
            <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </button>

      </div>
    </motion.div>
  );
};

export default LeftSection;
