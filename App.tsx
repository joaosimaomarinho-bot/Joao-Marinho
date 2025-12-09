import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import About from './components/About';
import QuoteAgent from './components/QuoteAgent';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-uk-black text-white font-sans selection:bg-uk-gold selection:text-uk-black">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <QuoteAgent />
      </main>
      <Footer />
    </div>
  );
};

export default App;