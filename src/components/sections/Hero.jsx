import React, { useState, useEffect } from 'react';
import ContactlessSymbol from '../ui/ContactlessSymbol';
import AnimatedLines from '../ui/AnimatedLines';

const Hero = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const maxScroll = window.innerHeight * 1.2;
            const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
            requestAnimationFrame(() => { setScrollProgress(progress); });
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Animated Flowing Lines Background */}
            <AnimatedLines />

            {/* Fixed Background (Z-0, behind content but above body) */}
            <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-0 pointer-events-none">
                {/* Bento Grid */}
                <div className="absolute inset-0 bento-grid-sm opacity-20"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-black/80"></div>
                <div className="transform translate-y-32 flex items-center justify-center">
                    <ContactlessSymbol progress={scrollProgress} />
                </div>
            </div>

            {/* Content Layer (Z-10) */}
            <div className="z-10 text-center space-y-8 flex flex-col items-center px-4 mt-[-100px]">
                <div className="flex items-center space-x-2 mb-8">
                    <span className="text-5xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">TAPO</span>
                </div>
                <h1 className="text-5xl md:text-8xl font-serif-custom italic font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 pb-2 drop-shadow-2xl">
                    unlock the city.<br />
                    <span className="font-serif-custom not-italic text-white">with just one tap.</span>
                </h1>
                <p className="text-blue-200 tracking-[0.2em] font-bold text-sm md:text-base uppercase animate-pulse">
                    Metro • Office • Airport • Retail
                </p>
            </div>

            <div className={`absolute bottom-10 animate-bounce text-gray-500 transition-opacity duration-500 ${scrollProgress > 0.05 ? 'opacity-0' : 'opacity-100'}`}>
                <p className="text-xs tracking-widest uppercase mb-2">Scroll to Activate</p>
                <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
            </div>
        </div>
    );
};

export default Hero;
