import React, { useRef } from 'react';
import { Shield } from 'lucide-react';

const Security = () => {
    const sectionRef = useRef(null);

    return (
        <div
            ref={sectionRef}
            className="relative z-30 min-h-screen bg-black flex flex-col items-center justify-center py-12 overflow-hidden"
        >
            {/* Bento Grid Background */}
            <div className="absolute inset-0 bento-grid opacity-40 pointer-events-none"></div>

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-900/10 to-black pointer-events-none"></div>

            {/* Animated Glow Orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

            {/* 3D Revolving Card System with Orbiting Particles */}
            <div className="relative w-full max-w-3xl h-[500px] flex items-center justify-center perspective-1000 group mb-20">

                {/* --- CIRCULAR ORBITING ELEMENTS --- */}
                {/* Orbit Ring 1 - Close orbit */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] animate-orbit-slow">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] animate-orbit-slow" style={{ animationDelay: '2s' }}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] animate-orbit-slow" style={{ animationDelay: '4s' }}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
                </div>

                {/* Orbit Ring 2 - Medium orbit */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] animate-orbit-medium">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-500/60 shadow-[0_0_15px_rgba(59,130,246,1)]"></div>
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] animate-orbit-medium" style={{ animationDelay: '3s' }}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,1)]"></div>
                </div>

                {/* Orbit Ring 3 - Far orbit with small particles */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] animate-orbit-fast opacity-30">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white shadow-[0_0_5px_rgba(255,255,255,0.8)]"></div>
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] animate-orbit-fast opacity-30" style={{ animationDelay: '1.5s' }}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white shadow-[0_0_5px_rgba(255,255,255,0.8)]"></div>
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] animate-orbit-fast opacity-30" style={{ animationDelay: '3s' }}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white shadow-[0_0_5px_rgba(255,255,255,0.8)]"></div>
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] animate-orbit-fast opacity-30" style={{ animationDelay: '4.5s' }}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white shadow-[0_0_5px_rgba(255,255,255,0.8)]"></div>
                </div>

                {/* Orbital Path Rings (visual guides - subtle) */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-blue-500/10"></div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-blue-500/5"></div>

                {/* --- CENTRAL AXIS BEAM (The "Core") --- */}
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-0"></div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[120%] bg-blue-500/20 blur-lg z-0"></div>


                {/* --- LEFT FLANK: Data Layer --- */}
                <div
                    className="absolute left-[15%] md:left-[25%] w-48 h-72 rounded-xl border border-blue-500/30 bg-blue-900/10 backdrop-blur-sm transform -rotate-y-12 translate-z-[-50px] transition-all duration-500 group-hover:-translate-x-12 group-hover:-rotate-y-25 animate-float"
                    style={{ animationDelay: '0s' }}
                >
                    {/* Fake Data Lines */}
                    <div className="p-6 space-y-3 opacity-30">
                        <div className="w-full h-1 bg-blue-400/50 rounded"></div>
                        <div className="w-2/3 h-1 bg-blue-400/50 rounded"></div>
                        <div className="w-full h-1 bg-blue-400/50 rounded"></div>
                        <div className="w-1/2 h-1 bg-blue-400/50 rounded"></div>
                    </div>
                    {/* Grid Texture */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f620_1px,transparent_1px),linear-gradient(to_bottom,#3b82f620_1px,transparent_1px)] bg-[size:16px_16px] opacity-20"></div>
                </div>


                {/* --- RIGHT FLANK: Verification Layer --- */}
                <div
                    className="absolute right-[15%] md:right-[25%] w-48 h-72 rounded-xl border border-blue-500/30 bg-blue-900/10 backdrop-blur-sm transform rotate-y-12 translate-z-[-50px] transition-all duration-500 group-hover:translate-x-12 group-hover:rotate-y-25 animate-float"
                    style={{ animationDelay: '1.5s' }}
                >
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                        <div className="w-24 h-24 rounded-full border-2 border-dashed border-blue-400 animate-spin-slow"></div>
                    </div>
                    {/* Grid Texture */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f620_1px,transparent_1px),linear-gradient(to_bottom,#3b82f620_1px,transparent_1px)] bg-[size:16px_16px] opacity-20"></div>
                </div>


                {/* --- CENTER: The Master Key (Holographic Card) --- */}
                <div className="relative z-20 w-64 h-96 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:shadow-[0_0_80px_rgba(59,130,246,0.3)] rounded-2xl">

                    {/* 1. Glass Frame */}
                    <div className="absolute inset-0 rounded-2xl border border-blue-400/40 bg-gradient-to-br from-gray-900/90 via-black/80 to-gray-900/90 backdrop-blur-xl shadow-2xl overflow-hidden">

                        {/* Scanning Laser */}
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-blue-400 shadow-[0_0_20px_rgba(59,130,246,1)] animate-[scan-line_4s_linear_infinite]"></div>

                        {/* Content Layout */}
                        <div className="flex flex-col items-center justify-center h-full p-6 text-center">

                            {/* Glowing Shield Icon */}
                            <div className="relative mb-8">
                                <div className="absolute inset-0 bg-blue-500 blur-[40px] opacity-20 animate-pulse"></div>
                                <div className="w-20 h-20 rounded-full bg-blue-500/10 border border-blue-400/50 flex items-center justify-center relative z-10 backdrop-blur-md">
                                    <Shield size={40} className="text-blue-300 drop-shadow-[0_0_10px_rgba(147,197,253,0.8)]" />
                                </div>
                                {/* Orbiting Particle around shield */}
                                <div className="absolute inset-0 border border-transparent rounded-full animate-spin-slow" style={{ borderTopColor: 'rgba(59,130,246,0.6)' }}></div>
                            </div>

                            {/* Typography */}
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold tracking-[0.2em] text-white drop-shadow-lg font-sans">ENCRYPTION</h3>
                                <div className="flex items-center justify-center space-x-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                                    <p className="text-blue-300/80 text-xs font-mono tracking-widest">OFFLINE SECURE</p>
                                </div>
                            </div>
                        </div>

                        {/* Subtle Noise Overlay */}
                        <div className="absolute inset-0 opacity-30 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
                    </div>

                    {/* 2. Depth Shadow / Floor Reflection */}
                    <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-40 h-4 bg-blue-500/40 blur-xl rounded-[100%] opacity-60 group-hover:w-56 transition-all duration-500"></div>
                </div>

            </div>

            <div className="text-center z-10 max-w-2xl px-4 pointer-events-none">
                <p className="text-blue-400 mb-4 font-mono text-xs uppercase tracking-widest">Zero Internet Required</p>
                <h2 className="text-3xl md:text-5xl font-serif-custom font-bold text-white drop-shadow-xl leading-tight">
                    offline first. <br /> secure always.
                </h2>
                <p className="mt-6 text-gray-400 text-base leading-relaxed">
                    Our Finite Token technology ensures you can enter the metro even if your data is off. We sync later.
                </p>
            </div>
        </div>
    );
};

export default Security;
