import React, { useState, useRef } from 'react';

/**
 * GlowCard - Premium card component with glassmorphism and glow effects
 * Features mouse-position-based glow and animated gradient border on hover
 */
const GlowCard = ({
    children,
    className = '',
    glowColor = 'blue',
    gradient = false,
    onClick
}) => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const cardRef = useRef(null);

    const glowColors = {
        blue: 'rgba(59, 130, 246, 0.3)',
        purple: 'rgba(168, 85, 247, 0.3)',
        cyan: 'rgba(6, 182, 212, 0.3)',
        green: 'rgba(34, 197, 94, 0.3)',
        red: 'rgba(239, 68, 68, 0.3)',
        yellow: 'rgba(234, 179, 8, 0.3)',
    };

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setMousePosition({ x, y });
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            className={`
                relative overflow-hidden rounded-2xl bg-gray-900/40 backdrop-blur-sm
                border border-white/10 transition-all duration-500
                hover:border-white/20 hover:-translate-y-1 hover:shadow-2xl
                ${gradient ? 'animated-border' : ''}
                ${onClick ? 'cursor-pointer' : ''}
                ${className}
            `}
            style={{
                boxShadow: isHovered
                    ? `0 20px 40px -12px ${glowColors[glowColor]}, 0 0 60px -15px ${glowColors[glowColor]}`
                    : '0 10px 30px -12px rgba(0, 0, 0, 0.5)'
            }}
        >
            {/* Mouse-following glow effect - Enhanced */}
            {isHovered && (
                <div
                    className="absolute pointer-events-none transition-opacity duration-300"
                    style={{
                        left: mousePosition.x,
                        top: mousePosition.y,
                        width: '400px',
                        height: '400px',
                        transform: 'translate(-50%, -50%)',
                        background: `radial-gradient(circle, ${glowColors[glowColor]} 0%, transparent 60%)`,
                        opacity: 0.9
                    }}
                />
            )}

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default GlowCard;
