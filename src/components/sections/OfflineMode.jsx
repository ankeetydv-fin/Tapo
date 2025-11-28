import React from 'react';
import { WifiOff } from 'lucide-react';

const OfflineMode = () => {
    return (
        <div className="relative z-30 bg-black py-40 flex flex-col items-center justify-center overflow-hidden">
            {/* Bento Grid Background */}
            <div className="absolute inset-0 bento-grid opacity-30 pointer-events-none"></div>

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

            {/* Subtle Glow */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 flex flex-col items-center">
                {/* The "No Signal" Animation Container */}
                <div className="relative mb-12 scale-110">
                    {/* Huge 0 */}
                    <span className="text-[12rem] md:text-[18rem] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-gray-800 to-black select-none opacity-90">0</span>

                    {/* Floating Status Badge & Signal Visualizer */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center w-full">
                        <div className="flex items-end gap-2 mb-6 h-16">
                            {/* Dynamic Signal Bars that "Fail" */}
                            <div className="w-3 md:w-4 bg-blue-500 rounded-t-sm animate-[signal-drop_2s_infinite_0s]" style={{ height: '40%' }}></div>
                            <div className="w-3 md:w-4 bg-blue-500 rounded-t-sm animate-[signal-drop_2s_infinite_0.2s]" style={{ height: '60%' }}></div>
                            <div className="w-3 md:w-4 bg-blue-500 rounded-t-sm animate-[signal-drop_2s_infinite_0.4s]" style={{ height: '80%' }}></div>
                            <div className="w-3 md:w-4 bg-blue-500 rounded-t-sm animate-[signal-drop_2s_infinite_0.6s]" style={{ height: '100%' }}></div>

                            {/* No Wifi Icon Overlay */}
                            <div className="absolute -right-12 top-0 text-red-500 animate-pulse">
                                <WifiOff size={32} />
                            </div>
                        </div>

                        <div className="text-3xl md:text-5xl font-bold text-white text-center whitespace-nowrap drop-shadow-2xl">
                            Internet <br /> Required
                        </div>
                    </div>
                </div>

                {/* Modern Glass Pill Status - Enhanced */}
                <div className="flex items-center space-x-3 glass-card glow-purple px-6 py-3 rounded-full shadow-2xl hover:border-green-500/30 transition-all duration-300 cursor-default animated-border">
                    <div className="relative">
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-ping absolute opacity-75"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500 relative"></div>
                    </div>
                    <p className="text-gray-300 text-sm font-mono uppercase tracking-widest">
                        Offline Mode: <span className="text-green-400 font-bold">Active</span>
                    </p>
                </div>

                <p className="text-gray-500 mt-10 text-lg max-w-md text-center px-6">
                    Don't let a dead zone stop your commute. <br />
                    <span className="text-white font-medium">TAPO works 100% offline.</span>
                </p>
            </div>
        </div>
    );
};

export default OfflineMode;
