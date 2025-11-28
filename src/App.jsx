import React, { useState, useEffect } from 'react';
import DigitalCursor from './components/ui/DigitalCursor';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Careers from './pages/Careers';
import Pay from './pages/Pay';
import Business from './pages/Business';
import Security from './pages/Security';

const App = () => {
  const [view, setView] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  console.log('App rendering view:', view);

  return (
    <div className="antialiased min-h-screen text-white">
      <DigitalCursor />

      {view === 'home' && <Home />}
      {view === 'about' && <About onBack={() => setView('home')} />}
      {view === 'careers' && <Careers onBack={() => setView('home')} />}
      {view === 'pay' && <Pay onBack={() => setView('home')} />}
      {view === 'business' && <Business onBack={() => setView('home')} />}
      {view === 'security' && <Security onBack={() => setView('home')} />}

      <Footer setView={setView} />
    </div>
  );
};

export default App;
