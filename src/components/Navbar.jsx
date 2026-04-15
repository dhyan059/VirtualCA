import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, Menu, X, ArrowRight, 
  Rocket, ShieldCheck, PieChart, Landmark, Globe, 
  UserPlus, FileText, CheckCircle2, Scale, 
  Search, Database, Users, ScrollText, Zap, Shield,
  CreditCard, Briefcase, TrendingUp, Sparkles,
  Building2, Receipt, Laptop, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuSections = [
    {
      id: 'startup',
      label: 'Products',
      icon: Laptop,
      items: [
        { label: 'Pvt Ltd Registration', desc: 'Secure your brand with zero hassle', icon: Building2, link: '/services/pvt-ltd-registration' },
        { label: 'LLP Registration', desc: 'Perfect for professional partnerships', icon: Scale, link: '/services/llp-registration' },
        { label: 'OPC Registration', desc: 'Solo entrepreneurs starting strong', icon: UserPlus, link: '/services/opc-registration' },
        { label: 'Trade License', desc: 'Local municipal compliance made easy', icon: ScrollText, link: '/services/trade-license' },
      ],
      featured: {
        title: 'New Service',
        label: 'Section 8 NGOs',
        desc: 'Register your charitable venture today.',
        link: '/services/section-8'
      }
    },
    {
      id: 'tax',
      label: 'Taxation',
      icon: Receipt,
      items: [
        { label: 'Income Tax Return', desc: 'Maximized refunds, guaranteed accuracy', icon: Landmark, link: '/services/itr-filing' },
        { label: 'Tax Audit', desc: 'Detailed forensic assessment for businesses', icon: Search, link: '/services/tax-audit' },
        { label: 'GST Returns', desc: 'Monthly & Quarterly filing automation', icon: FileText, link: '/services/gst-returns' },
        { label: 'TDS Compliance', desc: 'Worry-free withholding tax management', icon: Zap, link: '/services/tds' },
      ],
      featured: {
        title: 'Tax Season 2024',
        label: 'Expert Consultation',
        desc: 'Save up to 40% on your taxable income.',
        link: '/login'
      }
    },
    {
      id: 'compliance',
      label: 'Corporate',
      icon: Shield,
      items: [
        { label: 'ROC Compliance', desc: 'Keep your MCA filings up to date', icon: ShieldCheck, link: '/services/roc-filing' },
        { label: 'DIR-3 KYC', desc: 'Annual director verification protocol', icon: Users, link: '/services/dir-3-kyc' },
        { label: 'Audit Services', desc: 'Statutory & internal auditing expert', icon: CheckCircle2, link: '/services/audit' },
        { label: 'Annual Filing', desc: 'Complete year-end compliance package', icon: Database, link: '/services/annual-returns' },
      ],
      featured: {
        title: 'For Enterprises',
        label: 'Master Data Hub',
        desc: 'Unlock detailed insights on any company.',
        link: '/services/master-data'
      }
    }
  ];

  return (
    <nav 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100%', 
        zIndex: 1000, 
        background: scrolled ? 'rgba(11, 2, 28, 0.98)' : 'transparent', 
        backdropFilter: scrolled ? 'blur(25px)' : 'none', 
        borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.08)' : 'transparent'}`, 
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)' 
      }}
      onMouseLeave={() => setActiveTab(null)}
    >
      <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: scrolled ? '72px' : '90px', transition: 'height 0.4s ease' }}>
        
        {/* Branding */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: '900', fontSize: '1.25rem' }}>F</div>
          <span style={{ fontSize: '1.8rem', fontWeight: '800', fontFamily: "'Outfit', sans-serif", color: '#fff', letterSpacing: '-0.02em' }}>Finerva</span>
        </Link>

        {/* Professional Navigation */}
        <div style={{ display: 'none', gap: '1rem', alignItems: 'center', height: '100%' }} className="desktop-menu">
          {menuSections.map((section) => (
            <div 
              key={section.id} 
              onMouseEnter={() => setActiveTab(section.id)}
              style={{ height: '100%', display: 'flex', alignItems: 'center' }}
            >
              <button style={{ 
                background: 'none', 
                border: 'none', 
                color: activeTab === section.id ? '#fff' : 'rgba(255,255,255,0.65)', 
                padding: '0.75rem 1.25rem', 
                fontSize: '0.95rem', 
                fontWeight: '500', 
                cursor: 'pointer', 
                fontFamily: "'Outfit', sans-serif",
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.4rem',
                transition: '0.3s color'
              }}>
                {section.label}
                <ChevronDown size={14} style={{ opacity: 0.5, transform: activeTab === section.id ? 'rotate(180deg)' : 'none', transition: '0.3s all' }} />
              </button>
            </div>
          ))}
          <Link to="/contact" style={{ textDecoration: 'none', color: activeTab === 'contact' ? '#fff' : 'rgba(255,255,255,0.65)', fontSize: '0.95rem', fontWeight: '500', padding: '0.75rem 1.25rem', fontFamily: "'Outfit', sans-serif", transition: '0.3s' }}>Contact</Link>
          <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary)', fontSize: '0.95rem', fontWeight: '800', padding: '0.75rem 1.25rem', fontFamily: "'Outfit', sans-serif", transition: '0.3s' }}>CA Portal</Link>
        </div>

        {/* Global CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.50rem' }}>
          <div className="desktop-menu" style={{ display: 'none', alignItems: 'center', gap: '1.5rem' }}>
            <Link to="/login" style={{ textDecoration: 'none', color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem', fontWeight: '500', fontFamily: "'Outfit', sans-serif" }}>Sign In</Link>
            <Link to="/signup" className="btn-primary" style={{ padding: '0.7rem 2rem', borderRadius: '12px', fontSize: '0.9rem', boxShadow: '0 8px 16px rgba(217, 70, 239, 0.2)', textDecoration: 'none' }}>Get Started</Link>
          </div>
          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ display: 'none', background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '0.5rem' }}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            style={{ position: 'fixed', inset: 0, background: 'var(--bg-dark)', zIndex: 1100, padding: '2rem', paddingTop: '6rem' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {menuSections.map(s => (
                <div key={s.id}>
                  <div style={{ color: 'var(--primary)', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <s.icon size={18} /> {s.label}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.5rem' }}>
                    {s.items.map((item, i) => (
                      <Link key={i} to={item.link} onClick={() => setIsOpen(false)} style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '1rem' }}>{item.label}</Link>
                    ))}
                  </div>
                </div>
              ))}
              <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
              <Link to="/pricing" onClick={() => setIsOpen(false)} style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: '1.2rem', fontWeight: '500' }}>Pricing</Link>
              <Link to="/resources" onClick={() => setIsOpen(false)} style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: '1.2rem', fontWeight: '500' }}>Resources</Link>
              <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
              <Link to="/login" onClick={() => setIsOpen(false)} style={{ color: '#fff', textDecoration: 'none', fontSize: '1.2rem', fontWeight: '600' }}>Sign In</Link>
              <Link to="/signup" onClick={() => setIsOpen(false)} style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '1.2rem', fontWeight: '600' }}>Get Started</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Corporate Mega Menu Panel */}
      <AnimatePresence>
        {activeTab && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ 
              position: 'absolute', 
              top: '100%', 
              left: 0, 
              width: '100%', 
              background: 'rgba(11, 2, 28, 0.98)', 
              backdropFilter: 'blur(40px)', 
              borderBottom: '1px solid rgba(255,255,255,0.08)', 
              boxShadow: '0 40px 80px rgba(0,0,0,0.6)', 
              paddingBottom: '3rem' 
            }}
          >
            <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '3rem 3rem 0 3rem', display: 'grid', gridTemplateColumns: '1fr 320px', gap: '4rem' }}>
              
              {/* Category Items */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
                {menuSections.find(s => s.id === activeTab).items.map((item, i) => (
                  <Link 
                    key={i} 
                    to={item.link} 
                    style={{ textDecoration: 'none', group: 'navitem', display: 'flex', gap: '1.5rem', padding: '1rem', borderRadius: '16px', transition: '0.2s background', background: 'rgba(255,255,255,0.02)' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                  >
                    <div style={{ width: '48px', height: '48px', minWidth: '48px', background: 'rgba(217, 70, 239, 0.1)', color: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h5 style={{ color: '#fff', fontSize: '1rem', fontWeight: '600', marginBottom: '0.4rem', fontFamily: "'Outfit', sans-serif" }}>{item.label}</h5>
                      <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem', lineHeight: '1.4' }}>{item.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Sidebar / Featured */}
              <div style={{ background: 'rgba(217, 70, 239, 0.04)', borderRadius: '24px', padding: '2rem', border: '1px solid rgba(217, 70, 239, 0.1)' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>
                    <Sparkles size={16} /> 
                    <span style={{ fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{menuSections.find(s => s.id === activeTab).featured.title}</span>
                 </div>
                 <h4 style={{ color: '#fff', marginBottom: '0.5rem', fontSize: '1.25rem', fontFamily: "'Outfit', sans-serif" }}>{menuSections.find(s => s.id === activeTab).featured.label}</h4>
                 <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>{menuSections.find(s => s.id === activeTab).featured.desc}</p>
                 <Link to={menuSections.find(s => s.id === activeTab).featured.link} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff', fontWeight: '700', textDecoration: 'none', fontSize: '0.9rem' }}>
                    Learn More <ArrowRight size={16} />
                 </Link>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 1024px) {
          .desktop-menu { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
        @media (max-width: 1023px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
