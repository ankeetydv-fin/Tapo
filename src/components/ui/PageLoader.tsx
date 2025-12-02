import React from 'react';

interface PageLoaderProps {
    fullScreen?: boolean;
}

/**
 * Loading skeleton for page transitions
 * Matches TAPO aesthetic with glassmorphism and glow effects
 */
export const PageLoader: React.FC<PageLoaderProps> = ({ fullScreen = true }) => {
    return (
        <div
            className={`
        ${fullScreen ? 'fixed inset-0' : 'relative w-full h-full'}
        bg-black flex items-center justify-center z-50
      `}
        >
            {/* Background Effects */}
            <div className="absolute inset-0 bento-grid-sm opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-black" />

            {/* Animated Glow Orbs */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

            {/* Loading Content */}
            <div className="relative z-10 flex flex-col items-center space-y-6">
                {/* TAPO Logo Skeleton */}
                <div className="flex items-center space-x-2">
                    <div className="h-12 w-32 bg-white/10 rounded animate-shimmer" />
                </div>

                {/* Loading Indicator */}
                <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" />
                    <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>

                {/* Loading Text */}
                <p className="text-blue-400 text-sm font-mono tracking-widest uppercase animate-pulse">
                    Loading...
                </p>
            </div>
        </div>
    );
};

export default PageLoader;
