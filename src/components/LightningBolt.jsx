import React from 'react';
import { motion } from 'framer-motion';

const LightningBolt = ({ expandedSection }) => {
    const variants = {
        center: { left: '50%', x: '-50%' },
        leftExpanded: { left: '100%', x: '-100%' },
        rightExpanded: { left: '0%', x: '0%' }
    };

    const animateState = expandedSection === 'left' ? 'leftExpanded' :
        expandedSection === 'right' ? 'rightExpanded' : 'center';

    return (
        <motion.div
            className="absolute top-0 h-screen w-[200px] z-50 pointer-events-none flex items-center justify-center"
            initial="center"
            animate={animateState}
            variants={variants}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }}
        >
            <div className="relative w-full h-full flex items-center justify-center">
                <div className="w-full h-full flex items-center justify-center animate-pulse-glow">
                    <img
                        src="/lightning.png"
                        alt="Lightning Bolt"
                        className="max-h-[85vh] w-auto object-contain brightness-125 contrast-110"
                        onError={(e) => e.target.style.display = 'none'}
                    />
                    <div className="hidden text-[10rem] text-[#ffd700]">⚡</div>
                </div>
            </div>
        </motion.div>
    );
};

export default LightningBolt;
