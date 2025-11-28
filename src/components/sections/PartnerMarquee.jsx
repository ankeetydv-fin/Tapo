import React from 'react';
import { ASSETS } from '../../constants/assets';

const PartnerMarquee = () => {
    const partners = [
        { name: "Uber", domain: ASSETS.PARTNERS.UBER },
        { name: "Zomato", domain: ASSETS.PARTNERS.ZOMATO },
        { name: "Starbucks", domain: ASSETS.PARTNERS.STARBUCKS },
        { name: "PVR", domain: ASSETS.PARTNERS.PVR },
        { name: "DMRC", domain: ASSETS.PARTNERS.DMRC },
        { name: "JioMart", domain: ASSETS.PARTNERS.JIOMART },
        { name: "Ola", domain: ASSETS.PARTNERS.OLA },
        { name: "Swiggy", domain: ASSETS.PARTNERS.SWIGGY },
        { name: "Blue Tokai", domain: ASSETS.PARTNERS.BLUE_TOKAI }
    ];
    const marqueeList = [...partners, ...partners, ...partners];

    return (
        <div className="relative z-30 bg-black py-12 border-y border-white/5 overflow-hidden group">
            <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black to-transparent z-20"></div>
            <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black to-transparent z-20"></div>
            <div className="flex animate-marquee whitespace-nowrap hover-pause">
                {marqueeList.map((p, i) => (
                    <div key={i} className="mx-12 flex items-center justify-center">
                        <div className="h-12 w-32 flex items-center justify-center opacity-40 hover:opacity-100 transition-all duration-500 cursor-pointer grayscale hover:grayscale-0">
                            <img
                                src={`https://logo.clearbit.com/${p.domain}?size=100`}
                                alt={p.name}
                                className="max-h-10 w-auto object-contain brightness-0 invert hover:brightness-100 hover:invert-0"
                                onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = `<span class="text-xl font-bold tracking-widest text-gray-500 hover:text-white transition-colors font-serif-custom">${p.name}</span>`; }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PartnerMarquee;
