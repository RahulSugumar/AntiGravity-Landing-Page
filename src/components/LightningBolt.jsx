import React from 'react';
import { motion } from 'framer-motion';
import styles from './LightningBolt.module.css';

const LightningBolt = ({ expandedSection }) => {
    // Determine position based on expanded section
    // null = center (50%)
    // 'left' = move to right (100%)
    // 'right' = move to left (0%)

    const variants = {
        center: { left: '50%', x: '-50%' },
        leftExpanded: { left: '100%', x: '-100%' }, // Move to right edge
        rightExpanded: { left: '0%', x: '0%' }      // Move to left edge
    };

    const animateState = expandedSection === 'left' ? 'leftExpanded' :
        expandedSection === 'right' ? 'rightExpanded' : 'center';

    return (
        <motion.div
            className={styles.container}
            initial="center"
            animate={animateState}
            variants={variants}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }}
        >
            <div className={styles.boltWrapper}>
                {/* Placeholder for lightning.png */}
                <div className={styles.boltPlaceholder}>
                    <img src="/lightning.png" alt="Lightning Bolt" className={styles.boltImage} onError={(e) => e.target.style.display = 'none'} />
                    <div className={styles.fallbackBolt}>⚡</div>
                </div>
            </div>
        </motion.div>
    );
};

export default LightningBolt;
