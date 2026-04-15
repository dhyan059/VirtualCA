import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Search, BookOpen, Newspaper, Calculator, ArrowRight, Play, Sparkles, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Resources = () => {
   const articles = [
      {
         type: 'Blog Post',
         title: 'Decoding the Private Limited Company Registration Process',
         desc: 'A comprehensive step-by-step guide to everything you need to know about setting up your dream company in India.',
         img: 'https://images.unsplash.com/photo-1554224155-8d983422e86b?auto=format&fit=crop&q=80&w=800',
         icon: Newspaper,
         date: 'April 12, 2024'
      },
      {
         type: 'Expert Guide',
         title: 'Tax Season Checklist: Maximizing Deductions for 2024',
         desc: 'Ensure you are capturing all eligible tax breaks and managing your compliance with this curated checklist.',
         img: 'https://images.unsplash.com/photo-1454165833767-131f72a6a9d8?auto=format&fit=crop&q=80&w=800',
         icon: BookOpen,
         date: 'March 28, 2024'
      },
      {
         type: 'Compliance Tool',
         title: 'Interactive GST Calculator for High-Volume Businesses',
         desc: 'Automate your tax liability estimations with our premium browser-based GST tool for startups.',
         img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
         icon: Calculator,
         date: 'Tool'
      }
   ];

   return (
      <div style={{ background: 'var(--bg-dark)', minHeight: '100vh' }}>
         <Navbar />

         <main style={{ paddingTop: '160px', paddingBottom: '100px' }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

               {/* Hero Section */}
               <section style={{ textAlign: 'center', marginBottom: '80px' }}>
                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                  >
                     <div style={{ color: 'var(--primary)', fontWeight: '700', letterSpacing: '0.1em', marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.85rem' }}>FINERVA INTEL HUB</div>
                     <h1 style={{ fontFamily: 'var(--heading-font)', fontSize: '3.5rem', marginBottom: '2rem' }}>Knowledge to <span className="gradient-text">Lead.</span></h1>

                     <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
                        <Search style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
                        <input
                           type="text"
                           placeholder="Search guides, laws, or tools..."
                           style={{ width: '100%', padding: '1.25rem 1.25rem 1.25rem 3.5rem', borderRadius: '100px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: '#fff', fontSize: '1.1rem', outline: 'none' }}
                        />
                     </div>
                  </motion.div>
               </section>

               {/* Featured & Latest Content */}
               <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem', marginBottom: '80px' }}>
                  {/* Main Featured Card */}
                  <motion.div
                     whileHover={{ y: -5 }}
                     className="glass-panel"
                     style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}
                  >
                     <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem', background: 'var(--primary)', color: '#000', padding: '6px 14px', borderRadius: '100px', fontSize: '0.7rem', fontWeight: '800', zIndex: 10, boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>FEATURED WEBINAR</div>
                     <div style={{
                        width: '100%',
                        height: '250px',
                        borderRadius: '14px',
                        marginBottom: '2rem',
                        backgroundColor: 'rgba(255,255,255,0.03)',
                        backgroundImage: 'url(https://images.unsplash.com/photo-1591115710339-c76fc4249aa1?auto=format&fit=crop&q=80&w=800)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                     }}></div>
                     <h4 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Startup Tax Planning in 2024</h4>
                     <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.6 }}>Join our senior CAs to discuss the latest budget impacts on tech startups and cross-border SaaS compliance.</p>
                     <button className="btn-primary" style={{ width: '100%', gap: '0.75rem', padding: '1.25rem' }}>
                        Watch Webinar Recording <Play size={18} fill="currentColor" />
                     </button>
                  </motion.div>

                  {/* Newsletter / Sidebar */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                     <div className="glass-panel" style={{ padding: '2rem', background: 'linear-gradient(135deg, rgba(217, 70, 239, 0.05) 0%, transparent 100%)' }}>
                        <Sparkles style={{ color: 'var(--primary)', marginBottom: '1.5rem' }} size={32} />
                        <h3 style={{ marginBottom: '1rem' }}>Founder Insight</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>Get our weekly teardown of new compliance laws sent directly to your inbox.</p>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                           <input type="email" placeholder="email@startup.com" style={{ flex: 1, padding: '0.75rem 1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: '#fff', outline: 'none' }} />
                           <button className="btn-primary" style={{ padding: '0.75rem' }}><Send size={18} /></button>
                        </div>
                     </div>

                     <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h4 style={{ marginBottom: '1.25rem' }}>Popular Categories</h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                           {['Taxation', 'Registration', 'Funding', 'Compliance', 'IPR'].map(tag => (
                              <span key={tag} style={{ padding: '6px 14px', borderRadius: '100px', background: 'rgba(255,255,255,0.05)', fontSize: '0.8rem', color: 'var(--text-muted)', cursor: 'pointer', transition: '0.3s' }}>{tag}</span>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>

               {/* Articles Grid */}
               <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
                  {articles.map((art, idx) => (
                     <motion.div
                        key={idx}
                        whileHover={{ y: -10 }}
                        className="glass-panel"
                        style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                     >
                        <div style={{
                           width: '100%',
                           height: '220px',
                           backgroundColor: 'rgba(255,255,255,0.02)',
                           backgroundImage: `url(${art.img})`,
                           backgroundSize: 'cover',
                           backgroundPosition: 'center',
                           backgroundRepeat: 'no-repeat'
                        }}></div>
                        <div style={{ padding: '2.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                           <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                              <art.icon size={16} color="var(--primary)" />
                              <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '800', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{art.type}</span>
                              <span style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{art.date}</span>
                           </div>
                           <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', lineHeight: 1.4, fontWeight: '700' }}>{art.title}</h3>
                           <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: 1.6 }}>{art.desc}</p>

                           <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff', fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer' }}>
                              Read More <ArrowRight size={16} />
                           </div>
                        </div>
                     </motion.div>
                  ))}
               </div>
            </div>
         </main>

         <Footer />
      </div>
   );
};

export default Resources;
