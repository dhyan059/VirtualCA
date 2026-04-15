import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="home" style={{ background: 'var(--bg-dark)' }}>
      <Navbar />
      <main>
        <Hero />
        <Services />
        {/* All pricing is now integrated into individual service pages for a cleaner journey */}
      </main>
      <Footer />
    </div>
  );
};

export default Home;
