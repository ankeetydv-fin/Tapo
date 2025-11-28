import React from 'react';

const AnimatedLines = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    {/* Gradient for glowing effect */}
                    <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(59, 130, 246, 0)" />
                        <stop offset="50%" stopColor="rgba(59, 130, 246, 0.6)" />
                        <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
                    </linearGradient>
                    <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(6, 182, 212, 0)" />
                        <stop offset="50%" stopColor="rgba(6, 182, 212, 0.6)" />
                        <stop offset="100%" stopColor="rgba(6, 182, 212, 0)" />
                    </linearGradient>
                </defs>

                {/* Top Left Circuit Lines */}
                <g opacity="0.3">
                    <path
                        d="M 0 100 L 150 100 L 150 50 L 300 50"
                        stroke="url(#lineGradient1)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow"
                    />
                    <path
                        d="M 50 0 L 50 150 L 200 150 L 200 200"
                        stroke="url(#lineGradient2)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow-delayed-1"
                    />
                </g>

                {/* Top Right Circuit Lines */}
                <g opacity="0.3">
                    <path
                        d="M 100% 80 L calc(100% - 200px) 80 L calc(100% - 200px) 150 L calc(100% - 350px) 150"
                        stroke="url(#lineGradient1)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow-delayed-2"
                    />
                    <path
                        d="M calc(100% - 100px) 0 L calc(100% - 100px) 180 L calc(100% - 250px) 180"
                        stroke="url(#lineGradient2)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow-delayed-3"
                    />
                </g>

                {/* Center Flowing Lines */}
                <g opacity="0.2">
                    <path
                        d="M 0 50% L 200 50% L 200 calc(50% + 100px) L 400 calc(50% + 100px)"
                        stroke="url(#lineGradient1)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow"
                    />
                    <path
                        d="M 100% calc(50% - 50px) L calc(100% - 250px) calc(50% - 50px) L calc(100% - 250px) calc(50% + 80px)"
                        stroke="url(#lineGradient2)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow-delayed-1"
                    />
                </g>

                {/* Bottom Left Circuit Lines */}
                <g opacity="0.3">
                    <path
                        d="M 0 calc(100% - 150px) L 180 calc(100% - 150px) L 180 calc(100% - 50px) L 320 calc(100% - 50px)"
                        stroke="url(#lineGradient1)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow-delayed-2"
                    />
                    <path
                        d="M 100 100% L 100 calc(100% - 200px) L 250 calc(100% - 200px)"
                        stroke="url(#lineGradient2)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow-delayed-3"
                    />
                </g>

                {/* Bottom Right Circuit Lines */}
                <g opacity="0.3">
                    <path
                        d="M 100% calc(100% - 120px) L calc(100% - 220px) calc(100% - 120px) L calc(100% - 220px) calc(100% - 250px)"
                        stroke="url(#lineGradient1)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow"
                    />
                    <path
                        d="M calc(100% - 80px) 100% L calc(100% - 80px) calc(100% - 180px) L calc(100% - 300px) calc(100% - 180px)"
                        stroke="url(#lineGradient2)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow-delayed-1"
                    />
                </g>

                {/* Diagonal Flowing Lines */}
                <g opacity="0.2">
                    <path
                        d="M 0 0 L 150 150 L 300 150 L 450 300"
                        stroke="url(#lineGradient1)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow-delayed-2"
                        strokeDasharray="5,10"
                    />
                    <path
                        d="M 100% 0 L calc(100% - 200px) 200 L calc(100% - 400px) 200"
                        stroke="url(#lineGradient2)"
                        strokeWidth="1"
                        fill="none"
                        className="animate-line-flow-delayed-3"
                        strokeDasharray="5,10"
                    />
                </g>

                {/* Connection Nodes/Dots */}
                <g className="animate-pulse-slow">
                    <circle cx="150" cy="100" r="2" fill="rgba(59, 130, 246, 0.6)" />
                    <circle cx="150" cy="50" r="2" fill="rgba(59, 130, 246, 0.6)" />
                    <circle cx="50" cy="150" r="2" fill="rgba(6, 182, 212, 0.6)" />
                    <circle cx="200" cy="150" r="2" fill="rgba(6, 182, 212, 0.6)" />
                </g>
            </svg>
        </div>
    );
};

export default AnimatedLines;
