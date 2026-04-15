import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, ShieldCheck, PieChart, FileText, Globe, Zap } from 'lucide-react';

const services = [
  {
    icon: <Rocket size={24} />,
    title: 'Startup Launchpad',
    desc: 'Complete company registration support including LLP, OPC, and Pvt Ltd formation.',
    color: '#FFD700'
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Compliance Vault',
    desc: 'Stay ahead of ROC filings, annual accounts, and statutory audits with expert precision.',
    color: '#6366F1'
  },
  {
    icon: <Zap size={24} />,
    title: 'Instant GST/TAX',
    desc: 'Real-time GST registration, monthly returns, and optimized Income Tax planning.',
    color: '#FCD34D'
  },
  {
    icon: <PieChart size={24} />,
    title: 'Accounting Plus',
    desc: 'Cloud-based payroll management and custom outsourcing for businesses of all sizes.',
    color: '#EC4899'
  },
  {
    icon: <FileText size={24} />,
    title: 'IP Protection',
    desc: 'Secure your brand with Trademark, Copyright, and Patent registrations globally.',
    color: '#22C55E'
  },
  {
    icon: <Globe size={24} />,
    title: 'Global Compliance',
    desc: 'Import Export Code (IEC) and help with international business expansion and FDI.',
    color: '#F97316'
  }
];

const Services = () => {
  return (
    <section id="services" style={{ padding: '100px 0', background: 'rgba(255,255,255,0.02)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our <span className="gradient-text">Featured</span> Solutions</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
              We provide end-to-end financial and legal services to help you focus on what matters most—growing your business.
            </p>
          </motion.div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {services.map((svc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass-panel"
              style={{ padding: '2.5rem', cursor: 'default', transition: 'var(--transition-smooth)' }}
            >
              <div style={{ 
                width: '60px', 
                height: '60px', 
                background: `${svc.color}15`, 
                color: svc.color, 
                borderRadius: '16px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                {svc.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 600 }}>{svc.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>{svc.desc}</p>
              <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: svc.color, textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem' }}>
                Explore Details <Zap size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
