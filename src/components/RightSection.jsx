import React from 'react';
import { motion } from 'framer-motion';
import styles from './RightSection.module.css';

const RightSection = ({ isExpanded, isCollapsed, onClick }) => {
    return (
        <motion.div
            className={styles.container}
            initial={{ width: '50%' }}
            animate={{
                width: isExpanded ? '100%' : isCollapsed ? '0%' : '50%',
                opacity: isCollapsed ? 0 : 1
            }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }}
        >
            <div className={styles.overlay} />
            <div className={styles.content}>
                <div className={styles.badge}>For Renters</div>
                <h1 className={styles.heading}>Affordable solar, no roof needed.</h1>
                <p className={styles.subheading}>Rent solar panels remotely and save on your electricity bills instantly.</p>

                <ul className={styles.features}>
                    <li>✓ 40% Lower Bills</li>
                    <li>✓ No Installation Hassle</li>
                    <li>✓ Instant Savings</li>
                </ul>

                <button className={styles.button} onClick={onClick}>
                    Start Saving
                </button>
            </div>
        </motion.div>
    );
};

export default RightSection;
