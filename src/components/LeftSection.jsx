import React from 'react';
import { motion } from 'framer-motion';
import styles from './LeftSection.module.css';

const LeftSection = ({ isExpanded, isCollapsed, onClick }) => {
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
        <div className={styles.badge}>For Homeowners</div>
        <h1 className={styles.heading}>Earn from your empty roof.</h1>
        <p className={styles.subheading}>Turn your unused terrace into a monthly income source with zero investment.</p>

        <ul className={styles.features}>
          <li>✓ Zero Upfront Cost</li>
          <li>✓ Guaranteed Monthly Rent</li>
          <li>✓ 25-Year Agreement</li>
        </ul>

        <button className={styles.button} onClick={onClick}>
          Calculate Earnings
        </button>
      </div>
    </motion.div>
  );
};

export default LeftSection;
