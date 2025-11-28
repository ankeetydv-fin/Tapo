import React from 'react';

const PageLayout = ({ title, subtitle, children, onBack }) => (
    <div className="min-h-screen bg-black text-white pt-20 px-6">
        <button onClick={onBack} className="text-gray-400 hover:text-white mb-8 flex items-center space-x-2">
            <span>← Back to Home</span>
        </button>
        <h1 className="text-5xl md:text-7xl font-serif-custom font-bold mb-4">{title}</h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl">{subtitle}</p>
        {children}
    </div>
);

export default PageLayout;
