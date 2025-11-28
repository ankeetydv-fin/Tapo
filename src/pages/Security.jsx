import React from 'react';
import PageLayout from '../components/layout/PageLayout';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlowCard from '../components/ui/GlowCard';
import { Lock, ScanFace, PhoneOff } from 'lucide-react';

const Security = ({ onBack }) => (
    <PageLayout
        title="security isn't a feature. it's physics."
        subtitle="paranoid by design."
        onBack={onBack}
    >
        {/* Tech Section */}
        <AnimatedSection delay={100}>
            <div className="grid md:grid-cols-3 gap-8">
                {/* The Faraday Protocol */}
                <GlowCard glowColor="red" gradient className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-red-500/20 flex items-center justify-center mb-6">
                        <Lock size={28} className="text-red-400" />
                    </div>
                    <h3 className="text-2xl font-display-custom font-bold mb-4 text-white">The Faraday Protocol</h3>
                    <p className="text-gray-300 leading-relaxed font-mono">
                        your financial data is encrypted at the hardware level. even we can't see it.
                    </p>
                </GlowCard>

                {/* Biometric Sentinel */}
                <GlowCard glowColor="blue" gradient className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-6">
                        <ScanFace size={28} className="text-blue-400" />
                    </div>
                    <h3 className="text-2xl font-display-custom font-bold mb-4 text-white">Biometric Sentinel</h3>
                    <p className="text-gray-300 leading-relaxed font-mono">
                        small fares (&lt;₹200) are instant. big purchases require your face. smart friction.
                    </p>
                </GlowCard>

                {/* Kill Switch */}
                <GlowCard glowColor="purple" gradient className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6">
                        <SmartphoneOff size={28} className="text-purple-400" />
                    </div>
                    <h3 className="text-2xl font-display-custom font-bold mb-4 text-white">Kill Switch</h3>
                    <p className="text-gray-300 leading-relaxed font-mono">
                        lost your phone? nuke your wallet remotely. your money lives in the cloud, not in the plastic.
                    </p>
                </GlowCard>
            </div>
        </AnimatedSection>
    </PageLayout>
);

export default Security;
