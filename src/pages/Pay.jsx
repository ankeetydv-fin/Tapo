import React from 'react';
import PageLayout from '../components/layout/PageLayout';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlowCard from '../components/ui/GlowCard';
import { CreditCard, Shield, Users, PieChart } from 'lucide-react';

const Pay = ({ onBack }) => (
    <PageLayout
        title="plastic is dead."
        subtitle="ubiquity. universal access."
        onBack={onBack}
    >
        {/* Features Section */}
        <AnimatedSection delay={100}>
            <div className="grid md:grid-cols-2 gap-8">
                {/* Universal Access */}
                <GlowCard glowColor="blue" gradient className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-6">
                        <CreditCard size={28} className="text-blue-400" />
                    </div>
                    <h3 className="text-2xl font-display-custom font-bold mb-4 text-white">Universal Access</h3>
                    <p className="text-gray-300 leading-relaxed font-mono">
                        works at 10 million+ NFC terminals. if they take cards, they take TAPO.
                    </p>
                </GlowCard>

                {/* Ghost Mode */}
                <GlowCard glowColor="purple" gradient className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6">
                        <Shield size={28} className="text-purple-400" />
                    </div>
                    <h3 className="text-2xl font-display-custom font-bold mb-4 text-white">Ghost Mode</h3>
                    <p className="text-gray-300 leading-relaxed font-mono">
                        we generate single-use tokens. the merchant never sees your card number. privacy is default, not an option.
                    </p>
                </GlowCard>

                {/* Social Split */}
                <GlowCard glowColor="green" gradient className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6">
                        <Users size={28} className="text-green-400" />
                    </div>
                    <h3 className="text-2xl font-display-custom font-bold mb-4 text-white">Social Split</h3>
                    <p className="text-gray-300 leading-relaxed font-mono">
                        tap phones to split bills. no links. no qr codes. just proximity.
                    </p>
                </GlowCard>

                {/* Expense OS */}
                <GlowCard glowColor="yellow" gradient className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-yellow-500/20 flex items-center justify-center mb-6">
                        <PieChart size={28} className="text-yellow-400" />
                    </div>
                    <h3 className="text-2xl font-display-custom font-bold mb-4 text-white">Expense OS</h3>
                    <p className="text-gray-300 leading-relaxed font-mono">
                        your spending, categorized. know the cost of your commute vs. your coffee.
                    </p>
                </GlowCard>
            </div>
        </AnimatedSection>
    </PageLayout>
);

export default Pay;
