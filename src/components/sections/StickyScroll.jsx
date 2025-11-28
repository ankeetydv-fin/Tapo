import React, { useRef } from 'react';
import { Zap, Train, Building, ShoppingBag, Check } from 'lucide-react';
import PhoneMockup from '../ui/PhoneMockup';
import useScrollProgress from '../../hooks/useScrollProgress';

const StickyScroll = () => {
    const containerRef = useRef(null);
    const { step, isTapped } = useScrollProgress(containerRef);

    return (
        <div ref={containerRef} className="relative z-30 h-[300vh] bg-[#111]">
            <div className="sticky top-0 h-screen flex flex-col md:flex-row items-center justify-center overflow-hidden">
                <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-black relative">
                    <div className="relative perspective-1000 w-full h-full flex items-center justify-center">

                        {/* Step 0: Metro Scanner */}
                        <div className={`absolute bottom-0 z-10 transition-all duration-700 transform flex flex-col items-center ${step === 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-40'}`}>
                            <div className="w-64 h-64 rounded-full border-4 border-yellow-500/50 bg-gradient-to-br from-gray-800/80 to-black/90 backdrop-blur-md flex items-center justify-center relative overflow-hidden animate-scanner-pulse transform rotate-x-45 shadow-2xl">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                                <div className="w-48 h-48 rounded-full border-2 border-yellow-400/30 flex items-center justify-center">
                                    <div className="w-40 h-40 rounded-full border border-yellow-400/20"></div>
                                </div>
                                <Zap className="text-yellow-400 w-16 h-16 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)]" />
                            </div>
                            <div className="w-48 h-32 bg-gradient-to-b from-gray-800 to-gray-900 mt-[-30px] rounded-b-xl border-x border-b border-gray-700"></div>
                            <div className="text-yellow-500 font-mono text-xs mt-4 tracking-widest">TAP HERE</div>
                        </div>

                        {/* Step 1: Office */}
                        <div className={`absolute bottom-20 z-10 transition-all duration-700 transform ${step === 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                            <div className="w-32 h-40 bg-gray-900 rounded-lg border border-gray-700 shadow-2xl flex flex-col items-center p-4">
                                <div className="w-full h-8 bg-black mb-4 rounded border border-gray-800"></div>
                                <div className="w-20 h-20 bg-blue-900/20 rounded-lg flex items-center justify-center border border-blue-500/50">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                                </div>
                                <div className="text-[10px] text-gray-500 mt-2 font-mono">OFFICE ID</div>
                            </div>
                        </div>
                        {/* Step 2: POS */}
                        <div className={`absolute bottom-20 z-10 transition-all duration-700 transform ${step === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                            <div className="w-32 h-40 bg-white rounded-lg transform rotate-x-60 rotate-z-12 shadow-2xl flex flex-col items-center p-4 border-b-4 border-gray-400">
                                <div className="w-full h-20 bg-black rounded mb-2 border border-gray-500"></div>
                                <div className="w-8 h-8 rounded-full border-2 border-green-500 flex items-center justify-center bg-black">
                                    <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                                </div>
                            </div>
                        </div>

                        {/* Phone Animation - Scroll Synced */}
                        <div className={`transform transition-all duration-700 ease-out z-20 
                            ${step === 0 && !isTapped ? 'translate-y-0 rotate-x-10 scale-100' : ''}
                            ${step === 0 && isTapped ? 'translate-y-[50px] rotate-x-45 scale-[0.6]' : ''}
                            ${step === 1 ? 'translate-y-[-20px] rotate-x-10 rotate-z-0 scale-100' : ''}
                            ${step === 2 ? 'translate-x-10 translate-y-10 rotate-x-45 rotate-z-[-10deg] scale-110' : ''}
                        `}>
                            <PhoneMockup
                                screenContent={
                                    <div className={`h-full w-full flex flex-col items-center justify-center transition-colors duration-500
                                        ${step === 0 ? (isTapped ? 'bg-green-600' : 'bg-yellow-600') : ''} 
                                        ${step === 1 ? 'bg-blue-800' : ''}
                                        ${step === 2 ? 'bg-green-700' : ''}
                                    `}>
                                        {/* Step 0: Success Content (Green) */}
                                        <div className={`transition-opacity duration-300 absolute inset-0 flex flex-col items-center justify-center bg-green-600 ${step === 0 && isTapped ? 'opacity-100' : 'opacity-0'}`}>
                                            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-4 backdrop-blur-md animate-bounce">
                                                <Check size={40} className="text-white" />
                                            </div>
                                            <div className="text-2xl font-bold">Paid ₹30</div>
                                            <div className="text-xs text-white/70 mt-2 font-mono uppercase tracking-widest">Tap Successful</div>
                                        </div>

                                        {/* Default Content (Yellow/Ready) */}
                                        <div className={`transition-opacity duration-300 flex flex-col items-center ${step === 0 && isTapped ? 'opacity-0' : 'opacity-100'}`}>
                                            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-4 backdrop-blur-md">
                                                {step === 0 && <Train size={40} className="text-white" />}
                                                {step === 1 && <Building size={40} className="text-white" />}
                                                {step === 2 && <ShoppingBag size={40} className="text-white" />}
                                            </div>
                                            <div className="text-2xl font-bold">
                                                {step === 0 && "Ready to Tap"}
                                                {step === 1 && "Access"}
                                                {step === 2 && "Payment"}
                                            </div>
                                            <div className="text-xs text-white/70 mt-2 font-mono uppercase tracking-widest">
                                                {step === 0 ? "Offline Mode" : "Verified"}
                                            </div>
                                        </div>
                                    </div>
                                }
                                className={step === 0 && isTapped ? "shadow-[0_50px_100px_-20px_rgba(234,179,8,0.5)]" : ""}
                            />
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center p-8 bg-black z-30">
                    <div className="space-y-12 max-w-md relative">
                        <div className={`absolute top-0 left-0 transition-all duration-500 ${step === 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <h3 className="text-6xl font-serif-custom italic mb-2 text-yellow-500">commute</h3>
                            <h4 className="text-3xl font-bold mb-4">Breeze through gates.</h4>
                            <p className="text-gray-400 text-lg">Metro or Bus. Tap your phone even without internet. No more queues for tokens.</p>
                        </div>
                        <div className={`absolute top-0 left-0 transition-all duration-500 ${step === 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <h3 className="text-6xl font-serif-custom italic mb-2 text-blue-500">access</h3>
                            <h4 className="text-3xl font-bold mb-4">Your phone is your ID.</h4>
                            <p className="text-gray-400 text-lg">Enter your office or airport simply by tapping. Forget carrying multiple plastic cards.</p>
                        </div>
                        <div className={`absolute top-0 left-0 transition-all duration-500 ${step === 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <h3 className="text-6xl font-serif-custom italic mb-2 text-green-500">shop</h3>
                            <h4 className="text-3xl font-bold mb-4">Pay anywhere.</h4>
                            <p className="text-gray-400 text-lg">Coffee shops, retail stores, or malls. Use the same app to pay securely.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StickyScroll;
