import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import LightningBolt from './LightningBolt';

const LandingPage = () => {
    const [expandedSection, setExpandedSection] = useState(null);
    const navigate = useNavigate();

    const handleLeftClick = () => {
        setExpandedSection('left');
        setTimeout(() => {
            navigate('/know-more');
        }, 900);
    };

    const handleRightClick = () => {
        setExpandedSection('right');
        setTimeout(() => {
            navigate('/get-started');
        }, 900);
    };

    return (
        <div className="flex w-screen h-screen overflow-hidden relative bg-black flex-col md:flex-row">
            <LeftSection
                isExpanded={expandedSection === 'left'}
                isCollapsed={expandedSection === 'right'}
                onClick={handleLeftClick}
            />
            <LightningBolt expandedSection={expandedSection} />
            <RightSection
                isExpanded={expandedSection === 'right'}
                isCollapsed={expandedSection === 'left'}
                onClick={handleRightClick}
            />
        </div>
    );
};

export default LandingPage;
