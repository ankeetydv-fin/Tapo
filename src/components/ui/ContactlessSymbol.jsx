import React from 'react';

const ContactlessSymbol = ({ progress }) => {
    const baseSize = 200;
    const growthFactor = 12;
    const currentSize = baseSize * (1 + progress * growthFactor);

    let opacity = 0.6 + (progress * 0.4);
    if (opacity > 1) opacity = 1;

    if (progress > 0.7) {
        opacity = 1 - ((progress - 0.7) * 3.33);
        if (opacity < 0) opacity = 0;
    }

    let colorClass = "text-gray-800";
    if (progress > 0.1) colorClass = "text-blue-900";
    if (progress > 0.3) colorClass = "text-blue-700";
    if (progress > 0.5) colorClass = "text-blue-500";
    if (progress > 0.6) colorClass = "text-cyan-400";

    return (
        <div
            className={`transition-colors duration-100 ease-linear ${colorClass} flex items-center justify-center`}
            style={{
                width: `${currentSize}px`,
                height: `${currentSize}px`,
                transform: `rotate(0deg)`,
                opacity: opacity,
            }}
        >
            <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ overflow: 'visible' }}>
                <path d="M12 20h.01" strokeWidth="3" />
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0" style={{ animation: 'radio-wave 1.5s ease-in-out infinite 0s' }} />
                <path d="M5 12.55a11 11 0 0 1 14.08 0" style={{ animation: 'radio-wave 1.5s ease-in-out infinite 0.2s' }} />
                <path d="M1.42 9a16 16 0 0 1 21.16 0" style={{ animation: 'radio-wave 1.5s ease-in-out infinite 0.4s' }} />
            </svg>
        </div>
    );
};

export default ContactlessSymbol;
