import React from 'react';

const PhoneMockup = ({ screenContent, rotation = "rotate-0", scale = "scale-100", active = false, className = "" }) => (
    <div className={`phone-frame w-[280px] h-[580px] md:w-[320px] md:h-[650px] ${rotation} ${scale} ${className} flex flex-col items-center justify-center`}>
        <div className="notch"></div>
        <div className="w-full h-full bg-gray-900 text-white relative overflow-hidden">
            {screenContent}
        </div>
    </div>
);

export default PhoneMockup;
