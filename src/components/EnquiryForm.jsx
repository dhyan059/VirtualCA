import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Send, Info, CheckCircle, Loader2 } from 'lucide-react';

const EnquiryForm = ({ title = "Get a Free Quote", subtitle = "Our experts will contact you within 24 hours" }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate WordPress REST API Submission
    // Endpoint: POST /wp-json/virtualca/v1/enquiry
    console.log("Submitting to WordPress Backend...", formData);
    
    setTimeout(() => {
        setStatus('success');
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="glass-panel"
      style={{ 
        padding: '2.5rem', 
        maxWidth: '420px', 
        width: '100%',
        boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))' }}></div>
      
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', padding: '2rem 0' }}
          >
             <div style={{ width: '80px', height: '80px', background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                <CheckCircle size={40} />
             </div>
             <h3 style={{ marginBottom: '1rem' }}>Enquiry Received!</h3>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                A Chartered Accountant has been assigned to your lead. Expect a WhatsApp or Call within 6 hours.
             </p>
             <button onClick={() => setStatus('idle')} className="glass-panel" style={{ marginTop: '2rem', padding: '10px 20px', color: 'var(--primary)', border: '1px solid var(--primary)', cursor: 'pointer' }}>
                New Enquiry
             </button>
          </motion.div>
        ) : (
          <motion.div key="form" exit={{ opacity: 0, scale: 0.95 }}>
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--heading-font)', fontSize: '1.75rem', marginBottom: '0.5rem', color: '#fff' }}>{title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)', opacity: 0.7 }}>
                  <Info size={18} />
                </div>
                <select 
                  required
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  style={{ width: '100%', padding: '12px 12px 12px 3rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', fontSize: '0.95rem', appearance: 'none', cursor: 'pointer', outline: 'none' }}
                >
                  <option value="" style={{ background: '#0B0118' }}>Looking For</option>
                  <option value="startup" style={{ background: '#0B0118' }}>Startup Registration</option>
                  <option value="tax" style={{ background: '#0B0118' }}>Income Tax Return</option>
                  <option value="gst" style={{ background: '#0B0118' }}>GST Registration</option>
                  <option value="compliance" style={{ background: '#0B0118' }}>ROC Compliance</option>
                </select>
              </div>

              <div style={{ position: 'relative' }}>
                <User style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)', opacity: 0.7 }} size={18} />
                <input 
                  required
                  type="text" 
                  placeholder="Your Name" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  style={{ width: '100%', padding: '12px 12px 12px 3rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', outline: 'none' }}
                />
              </div>

              <div style={{ position: 'relative' }}>
                <Phone style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)', opacity: 0.7 }} size={18} />
                <input 
                  required
                  type="tel" 
                  placeholder="Mobile Number" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  style={{ width: '100%', padding: '12px 12px 12px 3rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', outline: 'none' }}
                />
              </div>

              <button 
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary" 
                style={{ width: '100%', padding: '14px', borderRadius: '12px', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontWeight: '600' }}
              >
                {status === 'loading' ? (
                  <><Loader2 size={18} className="animate-spin" /> Processing...</>
                ) : (
                  <><Send size={18} /> Submit Inquiry</>
                )}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default EnquiryForm;
