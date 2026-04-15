import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

const Hero = () => {
  return (
    <section style={{ position: 'relative', paddingTop: '180px', paddingBottom: '120px', overflow: 'hidden' }}>
      {/* Premium Background Elements */}
      <div style={{ position: 'absolute', top: '10%', right: '5%', width: '600px', height: '600px', background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)', filter: 'blur(120px)', zIndex: -1 }}></div>
      <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)', filter: 'blur(100px)', zIndex: -1 }}></div>
      
      {/* Floating Bokeh Nodes */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ 
            y: [0, -30, 0],
            x: [0, 20, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ 
            duration: 10 + i * 2, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          style={{
            position: 'absolute',
            width: `${100 + i * 50}px`,
            height: `${100 + i * 50}px`,
            background: 'var(--primary)',
            filter: 'blur(80px)',
            borderRadius: '50%',
            top: `${20 + i * 15}%`,
            left: `${10 + i * 20}%`,
            zIndex: -1,
            pointerEvents: 'none'
          }}
        />
      ))}

      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '5rem', alignItems: 'center' }}>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 style={{ fontFamily: 'var(--heading-font)', fontSize: 'clamp(2.5rem, 6vw, 4rem)', lineHeight: 1.05, fontWeight: 700, marginBottom: '2rem', letterSpacing: '-0.02em' }}>
            Elevate Your <br />
            <span className="gradient-text">Financial Future</span> <br />
            With Finerva
          </h1>
          
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '540px', lineHeight: 1.7 }}>
            Experience the confluence of expert human intelligence and next-gen AI. Seamless, fast, and remarkably intuitive taxation.
          </p>

          <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>99.9%</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Compliance Rate</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>50k+</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Filings Done</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
        >
          {/* Reusable Enquiry Form */}
          <EnquiryForm />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
