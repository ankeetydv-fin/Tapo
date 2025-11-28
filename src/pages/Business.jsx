import React from 'react';
import PageLayout from '../components/layout/PageLayout';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlowCard from '../components/ui/GlowCard';
import { Zap, WifiOff, DollarSign } from 'lucide-react';

const Business = ({ onBack }) => (
    <PageLayout
        title="queues are a bug. fix them."
        subtitle="upgrading your hardware is expensive. upgrading your software is free."
        onBack={onBack}
    >
        {/* Pitch Section */}
        <AnimatedSection delay={100}>
            <GlowCard glowColor="blue" gradient className="mb-16 p-8">
                <p className="text-xl text-gray-300 leading-relaxed font-mono">
                    accept TAPO payments on your existing NFC terminals. or turn your android phone into a terminal with our SoftPOS plugin.
                </p>
            </GlowCard>
        </AnimatedSection>

        {/* Why Partner Section */}
        <AnimatedSection delay={200}>
            <h3 className="text-3xl font-display-custom font-bold mb-10 text-white">Why Partner?</h3>
            <div className="grid md:grid-cols-3 gap-8">
                {/* 4x Speed */}
                <GlowCard glowColor="cyan" className="p-8 text-center">
                    <Zap className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
                    <h4 className="text-2xl font-display-custom font-bold text-white mb-4">4x Speed</h4>
                    <p className="text-gray-400 font-mono">
                        tap is 400% faster than scanning a QR code.
                    </p>
                </GlowCard>

                {/* Zero Downtime */}
                <GlowCard glowColor="purple" className="p-8 text-center">
                    <WifiOff className="w-12 h-12 text-purple-400 mx-auto mb-6" />
                    <h4 className="text-2xl font-display-custom font-bold text-white mb-4">Zero Downtime</h4>
                    <p className="text-gray-400 font-mono">
                        accept payments even when your shop's internet dies. we sync when you reconnect.
                    </p>
                </GlowCard>

                {/* Instant Settlement */}
                <GlowCard glowColor="green" className="p-8 text-center">
                    <DollarSign className="w-12 h-12 text-green-400 mx-auto mb-6" />
                    <h4 className="text-2xl font-display-custom font-bold text-white mb-4">Instant Settlement</h4>
                    <p className="text-gray-400 font-mono">
                        funds hit your bank before you close the shop.
                    </p>
                </GlowCard>
            </div>
        </AnimatedSection>
    </PageLayout>
);

export default Business;
