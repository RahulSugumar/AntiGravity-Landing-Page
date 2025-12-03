import React from 'react';
import { motion } from 'framer-motion';

const RightSection = ({ isExpanded, isCollapsed, onClick }) => {
    return (
        <motion.div
            className="h-screen relative flex items-center justify-center overflow-hidden z-10 bg-slate-950"
            initial={{ width: '50%' }}
            animate={{
                width: isExpanded ? '100%' : isCollapsed ? '0%' : '50%',
                opacity: isCollapsed ? 0 : 1
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Professional Background with Subtle Depth */}
            <div className="absolute inset-0 bg-gradient-to-bl from-slate-950 via-blue-950 to-slate-950 opacity-100" />

            {/* Abstract Shapes for Texture */}
            <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light" />

            {/* Content Container */}
            <div className="relative z-20 p-12 max-w-[640px] w-full mx-auto">

                {/* Badge */}
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-8">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2" />
                    For Renters
                </div>

                {/* Heading */}
                <h1 className="font-sans text-5xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
                    Solar Savings, <br />
                    <span className="text-blue-400">No Roof Needed</span>
                </h1>

                {/* Subheading */}
                <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-lg">
                    Rent solar panels remotely and slash your electricity bills instantly with our digital solar platform.
                </p>

                {/* Feature List */}
                <div className="space-y-5 mb-12">
                    {[
                        "Up to 40% Lower Bills",
                        "No Installation Hassle",
                        "Instant Digital Savings"
                    ].map((feature, i) => (
                        <div key={i} className="flex items-center gap-4 text-slate-200 font-medium">
                            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/50">
                                <svg className="w-3 h-3 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            {feature}
                        </div>
                    ))}
                </div>

                {/* CTA Button */}
                <button
                    className="group relative px-8 py-4 bg-blue-500 hover:bg-blue-400 text-white font-bold text-lg rounded-lg transition-all duration-300 shadow-lg shadow-blue-900/20 hover:shadow-blue-500/20 translate-y-0 hover:-translate-y-0.5"
                    onClick={onClick}
                >
                    <span className="flex items-center gap-2">
                        Start Saving
                        <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </span>
                </button>

            </div>
        </motion.div>
    );
};

export default RightSection;
