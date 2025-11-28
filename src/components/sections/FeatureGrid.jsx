import React from 'react';
import { BarChart, Zap, Users, Check } from 'lucide-react';

const FeatureGrid = () => {
    return (
        <div className="relative z-30 bg-black py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="mb-20">
                    <h3 className="text-5xl md:text-7xl font-serif-custom italic font-bold mb-6 leading-tight">
                        more than <br /> <span className="text-gray-500 not-italic font-sans tracking-tighter">just a tap.</span>
                    </h3>
                    <p className="text-xl text-gray-400 max-w-xl">A complete financial ecosystem in your pocket. Designed for the modern commuter.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[320px]">

                    {/* Card 1: Analytics (Span 2) */}
                    <div className="md:col-span-2 bg-neutral-900/40 rounded-3xl border border-white/10 p-8 relative overflow-hidden group hover:border-blue-500/50 transition-all duration-500">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-colors"></div>
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
                                    <BarChart size={24} />
                                </div>
                                <h4 className="text-2xl font-bold text-white mb-2">Expense Analytics</h4>
                                <p className="text-gray-400 max-w-sm">Track your commute vs. lifestyle spending with AI-powered insights.</p>
                            </div>

                            {/* Visualization: Graph */}
                            <div className="w-full h-32 flex items-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                <div className="w-1/6 bg-blue-500/20 h-[40%] rounded-t-md"></div>
                                <div className="w-1/6 bg-blue-500/40 h-[70%] rounded-t-md"></div>
                                <div className="w-1/6 bg-blue-500/30 h-[50%] rounded-t-md"></div>
                                <div className="w-1/6 bg-blue-500/60 h-[85%] rounded-t-md"></div>
                                <div className="w-1/6 bg-blue-500/20 h-[60%] rounded-t-md"></div>
                                <div className="w-1/6 bg-blue-500 h-[95%] rounded-t-md shadow-[0_0_20px_rgba(59,130,246,0.5)]"></div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: TAPO Coins */}
                    <div className="bg-neutral-900/40 rounded-3xl border border-white/10 p-8 relative overflow-hidden group hover:border-yellow-500/50 transition-all duration-500">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-yellow-500/20 rounded-full blur-3xl group-hover:bg-yellow-500/30 transition-colors"></div>
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center mb-4 text-yellow-400">
                                    <Zap size={24} />
                                </div>
                                <h4 className="text-2xl font-bold text-white mb-2">TAPO Coins</h4>
                                <p className="text-gray-400">Earn 2% back on every metro ride.</p>
                            </div>
                            <div className="flex items-center gap-2 mt-4">
                                <div className="text-3xl font-mono text-yellow-400 font-bold">2,450</div>
                                <div className="text-xs text-yellow-600 uppercase tracking-wider">Balance</div>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Split Bills */}
                    <div className="bg-neutral-900/40 rounded-3xl border border-white/10 p-8 relative overflow-hidden group hover:border-purple-500/50 transition-all duration-500">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl group-hover:bg-purple-500/30 transition-colors"></div>
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4 text-purple-400">
                                    <Users size={24} />
                                </div>
                                <h4 className="text-2xl font-bold text-white mb-2">Split Bills</h4>
                                <p className="text-gray-400">Split cab costs instantly.</p>
                            </div>
                            {/* Avatars */}
                            <div className="flex -space-x-3 mt-4">
                                <div className="w-10 h-10 rounded-full bg-gray-700 border-2 border-black"></div>
                                <div className="w-10 h-10 rounded-full bg-gray-600 border-2 border-black"></div>
                                <div className="w-10 h-10 rounded-full bg-purple-500 border-2 border-black flex items-center justify-center text-xs font-bold">You</div>
                            </div>
                        </div>
                    </div>

                    {/* Card 4: Auto Pay (Span 2) */}
                    <div className="md:col-span-2 bg-neutral-900/40 rounded-3xl border border-white/10 p-8 relative overflow-hidden group hover:border-green-500/50 transition-all duration-500 flex flex-col md:flex-row items-center justify-between">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-green-500/20 rounded-full blur-3xl group-hover:bg-green-500/30 transition-colors"></div>
                        <div className="relative z-10 max-w-md">
                            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-4 text-green-400">
                                <Check size={24} />
                            </div>
                            <h4 className="text-2xl font-bold text-white mb-2">Never Run Out</h4>
                            <p className="text-gray-400">Set auto-topup triggers. Balance &lt; ₹100 = Auto-add ₹500. Zero friction.</p>
                        </div>

                        {/* UI Toggle Visual */}
                        <div className="mt-8 md:mt-0 bg-black/50 p-4 rounded-xl border border-white/10 w-full md:w-64 relative z-10">
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-sm text-gray-400">Auto-Topup</span>
                                <div className="w-10 h-6 bg-green-500 rounded-full relative">
                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                </div>
                            </div>
                            <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
                                <div className="bg-green-500 w-3/4 h-full"></div>
                            </div>
                            <div className="flex justify-between mt-2 text-xs font-mono">
                                <span className="text-white">₹120 bal</span>
                                <span className="text-green-400">+₹500 ready</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default FeatureGrid;
