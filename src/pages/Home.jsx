import React from 'react';
import Hero from '../components/sections/Hero';
import Introduction from '../components/sections/Introduction';
import OfflineMode from '../components/sections/OfflineMode';
import StickyScroll from '../components/sections/StickyScroll';
import PartnerMarquee from '../components/sections/PartnerMarquee';
import FeatureGrid from '../components/sections/FeatureGrid';
import Security from '../components/sections/Security';

const Home = () => {
    return (
        <>
            <Hero />
            <Introduction />
            <OfflineMode />
            <StickyScroll />
            <PartnerMarquee />
            <FeatureGrid />
            <Security />
        </>
    );
};

export default Home;
