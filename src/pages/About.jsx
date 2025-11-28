import React from 'react';
import PageLayout from '../components/layout/PageLayout';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlowCard from '../components/ui/GlowCard';
import StatCounter from '../components/ui/StatCounter';
import { AlertCircle, CheckCircle, TrendingUp, Clock, Users, Zap } from 'lucide-react';

const About = ({ onBack }) => (
    <PageLayout
        title="movement, unhindered."
        subtitle="the modern city is a series of gates. turnstiles. boom barriers. checkout counters. we built a key that opens them all."
        onBack={onBack}
    >
        {/* Philosophy Section */}
        <AnimatedSection delay={100}>
            <div className="grid md:grid-cols-2 gap-8 mb-16">
                <GlowCard glowColor="red" gradient>
                    <div className="p-8">
                        <h3 className="text-3xl font-display-custom font-bold mb-6 text-red-400">The Problem</h3>
                        <p className="text-gray-300 leading-relaxed mb-4 text-lg font-mono">
                            the modern city is a series of gates. turnstiles. boom barriers. checkout counters.
                        </p>
                        <p className="text-gray-300 leading-relaxed text-lg font-mono">
                            waiting in line is a design failure.
                        </p>
                    </div>
                </GlowCard>

                <GlowCard glowColor="blue" gradient>
                    <div className="p-8">
                        <h3 className="text-3xl font-display-custom font-bold mb-6 text-blue-400">The Solution</h3>
                        <p className="text-gray-300 leading-relaxed mb-4 text-lg font-mono">
                            TAPO is not a wallet. it is a hardware-agnostic, offline-first protocol. by leveraging HCE (Host Card Emulation), we turn your phone into a secure, contactless master key.
                        </p>
                        <ul className="text-gray-300 space-y-2 font-mono">
                            <li>no internet? no problem.</li>
                            <li>no unlock? instant entry.</li>
                            <li>no friction? finally.</li>
                        </ul>
                    </div>
                </GlowCard>
            </div>
        </AnimatedSection>

        {/* Team Section */}
        <AnimatedSection delay={200}>
            <GlowCard glowColor="purple" gradient className="p-12 text-center">
                <h3 className="text-4xl font-display-custom font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-blue-200">
                    The Team
                </h3>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-mono">
                    built by obsessives who believe that waiting in line is a design failure.
                </p>
            </GlowCard>
        </AnimatedSection>
    </PageLayout>
);

export default About;
