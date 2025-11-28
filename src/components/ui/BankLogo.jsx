import React from 'react';

const BankLogo = ({ name, domain }) => (
    <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm flex items-center justify-center h-16 w-32 hover:bg-white/10 transition-colors group">
        <img
            src={`https://logo.clearbit.com/${domain}?size=60`}
            alt={name}
            className="max-h-8 max-w-full opacity-60 group-hover:opacity-100 transition-opacity filter grayscale group-hover:grayscale-0"
            onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerText = name; }}
        />
    </div>
);

export default BankLogo;
