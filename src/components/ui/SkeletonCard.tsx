import React from 'react';

interface SkeletonCardProps {
    className?: string;
    hasGlow?: boolean;
}

/**
 * Reusable skeleton card for loading states
 * Prevents layout shift during content loading
 */
export const SkeletonCard: React.FC<SkeletonCardProps> = ({
    className = '',
    hasGlow = false
}) => {
    return (
        <div
            className={`
        relative rounded-xl bg-white/5 backdrop-blur-sm border border-white/10
        overflow-hidden
        ${hasGlow ? 'glow-blue' : ''}
        ${className}
      `}
        >
            {/* Shimmer Effect */}
            <div className="absolute inset-0 animate-shimmer" />

            {/* Content Placeholders */}
            <div className="p-6 space-y-4">
                <div className="h-8 w-3/4 bg-white/10 rounded" />
                <div className="h-4 w-full bg-white/5 rounded" />
                <div className="h-4 w-5/6 bg-white/5 rounded" />
            </div>
        </div>
    );
};

export default SkeletonCard;
