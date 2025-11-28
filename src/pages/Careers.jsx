import React from 'react';
import PageLayout from '../components/layout/PageLayout';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlowCard from '../components/ui/GlowCard';
import { Code, PenTool, TrendingUp, ArrowRight } from 'lucide-react';

const Careers = ({ onBack }) => (
    <PageLayout
        title="for the few who build."
        subtitle="we are solving the problems that the giants found 'too messy'."
        onBack={onBack}
    >
        {/* Pitch Section */}
        <AnimatedSection delay={100}>
            <GlowCard glowColor="purple" gradient className="mb-16 p-8">
                <p className="text-xl text-gray-300 leading-relaxed font-mono">
                    offline cryptography. sub-300ms latency. distributed reconciliation.
                    <br /><br />
                    if these words excite you, you belong here. if they scare you, swipe left.
                </p>
            </GlowCard>
        </AnimatedSection>

        {/* Roles Section */}
        <AnimatedSection delay={200}>
            <h3 className="text-3xl font-display-custom font-bold mb-10 text-white">Open Roles</h3>
            <div className="space-y-6">
                {/* Systems Architect */}
                <GlowCard glowColor="blue" className="p-8 group cursor-pointer hover:bg-white/5 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <Code className="text-blue-400" size={24} />
                                <h4 className="text-2xl font-display-custom font-bold text-white">Systems Architect (Core)</h4>
                            </div>
                            <p className="text-gray-400 font-mono mb-2">The Mission: make the impossible happen offline.</p>
                            <p className="text-sm text-blue-300 font-mono">The Stack: rust, c++, android kernel.</p>
                        </div>
                        <ArrowRight className="text-gray-500 group-hover:text-white transition-colors transform group-hover:translate-x-2" />
                    </div>
                </GlowCard>

                {/* Product Designer */}
                <GlowCard glowColor="purple" className="p-8 group cursor-pointer hover:bg-white/5 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <PenTool className="text-purple-400" size={24} />
                                <h4 className="text-2xl font-display-custom font-bold text-white">Product Designer</h4>
                            </div>
                            <p className="text-gray-400 font-mono mb-2">The Mission: make finance look like art.</p>
                            <p className="text-sm text-purple-300 font-mono">The Vibe: dark mode is a religion, not a setting.</p>
                        </div>
                        <ArrowRight className="text-gray-500 group-hover:text-white transition-colors transform group-hover:translate-x-2" />
                    </div>
                </GlowCard>

                {/* Growth Engineer */}
                <GlowCard glowColor="green" className="p-8 group cursor-pointer hover:bg-white/5 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <TrendingUp className="text-green-400" size={24} />
                                <h4 className="text-2xl font-display-custom font-bold text-white">Growth Engineer</h4>
                            </div>
                            <p className="text-gray-400 font-mono mb-2">The Mission: acquisition at the speed of thought.</p>
                        </div>
                        <ArrowRight className="text-gray-500 group-hover:text-white transition-colors transform group-hover:translate-x-2" />
                    </div>
                </GlowCard>
            </div>
        </AnimatedSection>
    </PageLayout>
);

export default Careers;
