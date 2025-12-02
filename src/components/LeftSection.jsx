import React from 'react';
import { motion } from 'framer-motion';

const LeftSection = ({ isExpanded, isCollapsed, onClick }) => {
  return (
    <motion.div
      className="h-screen relative flex items-center justify-center overflow-hidden z-10"
      initial={{ width: '50%' }}
      animate={{
        width: isExpanded ? '100%' : isCollapsed ? '0%' : '50%',
        opacity: isCollapsed ? 0 : 1
      }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }}
    >
      {/* Complex Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#0f3443] via-[#34e89e] to-[#0f3443] opacity-90" />
      <div className="absolute inset-0 bg-black/20" /> {/* Dim overlay for text contrast */}

      {/* Glassmorphism Content Card */}
      <div className="relative z-20 p-12 max-w-[600px] w-full mx-auto">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 shadow-2xl ring-1 ring-white/10">

          {/* Badge */}
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#34e89e]/20 border border-[#34e89e]/30 text-[#34e89e] text-xs font-bold uppercase tracking-widest mb-8 shadow-[0_0_15px_rgba(52,232,158,0.3)]">
            For Homeowners
          </div>

          {/* Heading */}
          <h1 className="font-sans text-5xl md:text-6xl font-black text-white mb-6 leading-[1.1] tracking-tight drop-shadow-lg">
            Monetize Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34e89e] to-white">Empty Roof</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg text-white/90 mb-10 leading-relaxed font-medium">
            Transform your unused terrace into a consistent monthly income stream. Zero investment required.
          </p>

          {/* Feature List */}
          <div className="space-y-4 mb-10">
            {[
              "Zero Upfront Investment",
              "Guaranteed Monthly Rent",
              "25-Year Lease Agreement"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-4 text-white/95 font-medium">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#34e89e] flex items-center justify-center text-[#0f3443] text-sm font-bold">✓</div>
                {feature}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button
            className="group relative w-full sm:w-auto px-8 py-4 bg-white text-[#0f3443] font-bold text-lg rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(52,232,158,0.6)] transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
            onClick={onClick}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Calculate Earnings
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#34e89e] to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

        </div>
      </div>
    </motion.div>
  );
};

export default LeftSection;
