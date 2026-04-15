import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Share2, Globe } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      value: '+91 97000 00000',
      desc: 'Mon-Fri from 9am to 6pm.',
      color: 'var(--primary)'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'support@finerva.in',
      desc: 'Our team will respond within 2hrs.',
      color: '#3B82F6'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+91 97000 00055',
      desc: 'Instant support for quick queries.',
      color: '#10B981'
    }
  ];

  return (
    <div style={{ background: 'var(--bg-dark)', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      <Navbar />
      
      {/* Background Glows */}
      <div style={{ position: 'absolute', top: '10%', right: '-5%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(217, 70, 239, 0.05) 0%, transparent 70%)', filter: 'blur(100px)', zIndex: 0 }}></div>
      <div style={{ position: 'absolute', bottom: '10%', left: '-5%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 70%)', filter: 'blur(120px)', zIndex: 0 }}></div>

      <main style={{ paddingTop: '160px', paddingBottom: '120px', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          
          {/* Header */}
          <section style={{ textAlign: 'center', marginBottom: '80px' }}>
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
             >
                <h1 style={{ fontFamily: 'var(--heading-font)', fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: '800', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                   Let’s Build Something <span className="gradient-text">Exceptional</span> Together.
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                   Have a complex tax query or a startup registration goal? Our experts are standing by to guide your journey.
                </p>
             </motion.div>
          </section>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'flex-start' }}>
            
            {/* Left: Contact Info & Map */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
               <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                  {contactInfo.map((item, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -5 }}
                      className="glass-panel" 
                      style={{ padding: '2rem' }}
                    >
                       <div style={{ width: '40px', height: '40px', background: `${item.color}15`, color: item.color, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                          <item.icon size={20} />
                       </div>
                       <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.5rem' }}>{item.title}</h4>
                       <p style={{ fontSize: '0.9rem', color: '#fff', marginBottom: '0.25rem', fontWeight: '600' }}>{item.value}</p>
                       <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                    </motion.div>
                  ))}
               </div>

               <div className="glass-panel" style={{ padding: '2.5rem' }}>
                  <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
                     <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '14px', height: 'fit-content' }}>
                        <MapPin size={24} color="var(--primary)" />
                     </div>
                     <div>
                        <h4 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>Our Headquarters</h4>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                           Plot no.18, iLabs Centre, Level 2, Oval Building,<br /> 
                           Inorbit Mall Rd, Hyderabad, Telangana 500081
                        </p>
                     </div>
                  </div>
                  
                  {/* Styled Map Iframe */}
                  <div style={{ width: '100%', height: '250px', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
                    <iframe 
                      title="Finerva HQ"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.273656728038!2d78.38466637516413!3d17.436154983451554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb910fb9d0738d%3A0xe542617f69273c66!2siLabs%20Centre!5e0!3m2!1sen!2sin!4v1712586000000!5m2!1sen!2sin" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }} 
                      allowFullScreen="" 
                      loading="lazy"
                    ></iframe>
                  </div>
               </div>
            </div>

            {/* Right: Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-panel" 
              style={{ padding: '4rem', background: 'rgba(255,255,255,0.01)' }}
            >
               <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1rem', fontFamily: 'var(--heading-font)' }}>Send a Message</h3>
               <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>Give us a few details and we will reach out to you within the next business hour.</p>
               
               <form style={{ display: 'grid', gap: '1.5rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                       <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', fontWeight: '600' }}>Full Name</label>
                       <input type="text" placeholder="John Doe" style={{ padding: '12px 16px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '10px', color: '#fff', outline: 'none' }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                       <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', fontWeight: '600' }}>Email Address</label>
                       <input type="email" placeholder="john@company.com" style={{ padding: '12px 16px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '10px', color: '#fff', outline: 'none' }} />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                     <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', fontWeight: '600' }}>Subject</label>
                     <select style={{ padding: '12px 16px', background: 'rgba(15, 2, 32, 0.98)', border: '1px solid var(--glass-border)', borderRadius: '10px', color: '#fff', outline: 'none' }}>
                        <option>New Company Registration</option>
                        <option>GST & Compliance Filing</option>
                        <option>Expert Consultation</option>
                        <option>Others</option>
                     </select>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                     <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', fontWeight: '600' }}>Message</label>
                     <textarea placeholder="How can we help you today?" rows="5" style={{ padding: '12px 16px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '10px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
                  </div>

                  <button className="btn-primary" style={{ padding: '1rem', borderRadius: '12px', fontSize: '1rem', fontWeight: '700', marginTop: '1rem', gap: '0.75rem' }}>
                    Send Message <Send size={18} />
                  </button>
               </form>

               <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                  <Share2 size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
                  <Globe size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
                  <Send size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
               </div>
            </motion.div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
