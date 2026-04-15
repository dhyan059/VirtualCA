import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Briefcase, User, ArrowRight, Zap, Star, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const DashboardLauncher = () => {
  const dashboards = [
    {
      title: 'Admin Command',
      desc: 'Global metrics, revenue growth, and organizational oversight.',
      icon: Shield,
      path: '/dashboard/admin',
      color: '#D946EF',
      tag: 'STRATEGIC'
    },
    {
      title: 'CA Executive',
      desc: 'Case management, lead follow-ups, and operational workflow.',
      icon: Briefcase,
      path: '/login', // Force login first!
      color: '#3B82F6',
      tag: 'OPERATIONAL'
    },
    {
      title: 'Client Portal',
      desc: 'Project tracking, document vault, and payment history.',
      icon: User,
      path: '/dashboard/client',
      color: '#10B981',
      tag: 'USER EXPERIENCE'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#05010d', color: '#fff', position: 'relative', overflow: 'hidden' }}>
      <Navbar />
      
      {/* Background Decorative Elements */}
      <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 70%)', filter: 'blur(100px)', zIndex: 0 }}></div>

      <main style={{ paddingTop: '160px', paddingBottom: '100px', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          
          <section style={{ textAlign: 'center', marginBottom: '80px' }}>
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '8px 16px', borderRadius: '100px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'var(--primary)', fontWeight: '800', fontSize: '0.75rem', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>
                   <Zap size={14} /> MULTI-ROLE ECOSYSTEM
                </div>
                <h1 style={{ fontFamily: 'var(--heading-font)', fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: '800', marginBottom: '1.5rem' }}>
                   One Platform. <span className="gradient-text">Three Worlds.</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
                   Experience our ultra-stylish dashboard ecosystem tailored for every stakeholder in the Finerva intelligence loop.
                </p>
             </motion.div>
          </section>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
             {dashboards.map((dash, i) => (
               <Link key={i} to={dash.path} style={{ textDecoration: 'none', color: 'inherit' }}>
                 <motion.div 
                   whileHover={{ y: -10, scale: 1.02 }}
                   className="glass-panel" 
                   style={{ padding: '3rem', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.01)' }}
                 >
                    <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '0.65rem', fontWeight: '900', color: dash.color, letterSpacing: '0.1em' }}>{dash.tag}</div>
                    
                    <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: `${dash.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: dash.color, marginBottom: '2rem', border: `1px solid ${dash.color}30` }}>
                       <dash.icon size={32} />
                    </div>
                    
                    <h3 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '1rem' }}>{dash.title}</h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '2.5rem', flex: 1 }}>{dash.desc}</p>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#fff', fontWeight: '700', fontSize: '0.9rem' }}>
                       Enter Portal <ArrowRight size={18} />
                    </div>
                 </motion.div>
               </Link>
             ))}
          </div>

          <footer style={{ marginTop: '80px', textAlign: 'center' }}>
             <div style={{ display: 'inline-flex', alignItems: 'center', gap: '2rem', padding: '1.5rem 3rem', borderRadius: '20px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                   <ShieldCheck size={20} color="#10B981" />
                   <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>AES-256 Encryption</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                   <Star size={20} color="#F59E0B" />
                   <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Executive Grade Security</span>
                </div>
             </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default DashboardLauncher;
