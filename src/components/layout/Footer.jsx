import React from 'react';
import BankLogo from '../ui/BankLogo';
import { ASSETS } from '../../constants/assets';

const Footer = ({ setView }) => {
    const partners = [
        { name: "DMRC", domain: ASSETS.PARTNERS.DMRC },
        { name: "Uber", domain: ASSETS.PARTNERS.UBER },
        { name: "WeWork", domain: ASSETS.PARTNERS.WEWORK },
        { name: "ICICI Bank", domain: ASSETS.PARTNERS.ICICI },
        { name: "Starbucks", domain: ASSETS.PARTNERS.STARBUCKS }
    ];

    return (
        <div className="relative z-30 bg-black py-20 px-6 border-t border-gray-900">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-serif-custom font-bold mb-4">
                        one tap. <br />
                        <span className="italic text-blue-500">endless possibilities.</span>
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto mt-6">
                        TAPO is currently rolling out in select metro stations and partner locations.
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-6 mb-20">
                    {partners.map((partner, i) => (
                        <BankLogo key={i} name={partner.name} domain={partner.domain} />
                    ))}
                </div>
                <div className="grid md:grid-cols-2 gap-12 border-t border-gray-800 pt-12">
                    <div>
                        <h3 className="text-3xl font-extrabold tracking-widest text-white mb-6 cursor-pointer" onClick={() => setView('home')}>TAPO</h3>
                        <h3 className="text-xl font-bold mb-4">your city in your pocket.</h3>
                        <p className="text-gray-500 text-sm">TAPO encrypts all data and transactions to ensure a completely secure experience for our members.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-bold mb-4 text-gray-300">products</h4>
                            <ul className="space-y-2 text-gray-500 text-sm">
                                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('pay')}>TAPO Pay</li>
                                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('business')}>Merchants</li>
                                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('security')}>Trust & Safety</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-gray-300">company</h4>
                            <ul className="space-y-2 text-gray-500 text-sm">
                                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('about')}>About TAPO</li>
                                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('careers')}>Careers</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mt-12 text-center text-gray-700 text-xs">
                    copyright © 2025 TAPO Technologies Pvt Ltd.
                </div>
            </div>
        </div>
    );
};

export default Footer;
