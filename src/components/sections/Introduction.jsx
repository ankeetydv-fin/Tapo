import React, { useState, useEffect, useRef } from 'react';
import { Zap, Check } from 'lucide-react';
import PhoneMockup from '../ui/PhoneMockup';
import { ASSETS } from '../../constants/assets';

const Introduction = () => {
    const [visible, setVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.2 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        // Transparent Background (Z-10), allows fixed background to show through
        <div ref={ref} className="relative z-10 bg-transparent min-h-screen flex flex-col items-center justify-center py-20 pointer-events-none">
            <div className={`transition-all duration-1000 transform ${visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'} text-center mb-16 z-10 px-4`}>
                <p className="text-cyan-400 tracking-widest font-bold mb-4 drop-shadow-lg">THE UNIVERSAL PASS</p>
                <h2 className="text-4xl md:text-7xl font-serif-custom italic font-bold leading-tight drop-shadow-2xl">
                    replace your wallet <br />
                    <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">with your phone</span>
                </h2>
                <p className="mt-6 text-gray-300 text-lg max-w-2xl mx-auto font-medium drop-shadow-md">
                    No more queuing for tokens. No more carrying office IDs. <br />
                    One app. Zero internet required. Complete freedom.
                </p>
            </div>

            <div className={`transition-all duration-1000 delay-300 transform ${visible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
                <PhoneMockup
                    screenContent={
                        <div className="h-full flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm relative border-4 border-gray-800/50 rounded-[32px]">
                            <div
                                className={`absolute w-56 h-36 rounded-xl border border-white/20 shadow-2xl transform transition-all duration-[2000ms] ${visible ? 'translate-y-0 rotate-90 scale-100' : 'translate-y-[200%] rotate-0 scale-90'}`}
                                style={{
                                    backgroundImage: `url("${ASSETS.CARD_TEXTURE}")`,
                                    backgroundSize: 'cover'
                                }}
                            >
                                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
                                <div className="absolute top-4 right-4 flex space-x-2">
                                    <Zap size={16} className="text-white/80" />
                                </div>
                                <div className="absolute top-4 left-4 font-bold text-white tracking-widest">TAPO</div>
                                <div className="absolute bottom-4 left-4 text-white">
                                    <div className="text-[10px] uppercase text-gray-300">Universal ID</div>
                                    <div className="font-mono text-sm tracking-wider">Rohit Sharma</div>
                                </div>
                                <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-purple-500 opacity-80 overflow-hidden">
                                    <div className="absolute inset-0 animate-shimmer"></div>
                                </div>
                            </div>

                            <div className="z-10 text-center mt-64">
                                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-green-500/50 animate-pulse">
                                    <Check className="text-green-500" size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-green-400">Access Granted</h3>
                                <p className="text-xs text-gray-400 mt-2">Works offline. Anytime. Anywhere.</p>
                            </div>
                        </div>
                    }
                />
            </div>
        </div>
    );
};

export default Introduction;
