import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EnquiryForm from '../components/EnquiryForm';
import { CheckCircle, ArrowRight, Shield, Zap, Target, CreditCard, Sparkles, HelpCircle } from 'lucide-react';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  
  // High-end Data Mapping for Services
  const serviceDatabase = {
    'pvt-ltd-registration': {
      title: 'Private Limited Company Registration',
      price: '₹14,999',
      includes: ['DSC for 2 Directors', 'DIN for 2 Directors', 'Name Approval (RUN)', 'MOA & AOA Drafting', 'PAN & TAN Application'],
      desc: 'The gold standard for Indian startups. We help you scale with complete legal protection and funding readiness.'
    },
    'llp-registration': {
      title: 'Limited Liability Partnership (LLP)',
      price: '₹9,999',
      includes: ['Partnership Deed Drafting', 'DSC for Partners', 'LLP Agreement Filing', 'PAN & TAN Assistance'],
      desc: 'Ideal for professional consulting and small businesses seeking limited liability without the compliance overhead of a company.'
    },
    'gst-registration': {
      title: 'GST Registration',
      price: '₹1,999',
      includes: ['Certificate Issuance', 'TRN & ARN Generation', 'HSN/SAC Classification', 'Expert Consultation'],
      desc: 'Simplify your tax compliance from day one. Fast, accurate GST registration for all business types.'
    },
    'opc-registration': {
      title: 'One Person Company (OPC)',
      price: '₹12,499',
      includes: ['Sole Director DSC', 'Name Approval (RUN)', 'MOA & AOA Drafting', 'PAN & TAN Issuance'],
      desc: 'The perfect corporate structure for solo founders seeking the credibility of a company with simplified compliance.'
    },
    'section-8-company': {
      title: 'Section 8 NGO Registration',
      price: '₹24,999',
      includes: ['Non-Profit License', 'MOA & AOA Drafting', 'Digital Signatures', 'Trust/Society Verification'],
      desc: 'Launch your social impact venture with zero-profit compliance and tax-exempt status for your charity.'
    },
    'roc-filing': {
      title: 'ROC Annual Compliance',
      price: '₹8,999',
      includes: ['Form AOC-4 filing', 'Form MGT-7 filing', 'Director Report Drafting', 'Statutory Registers Update'],
      desc: 'Keep your company legal and legacy-proof with our expert-led Registrar of Companies annual management.'
    },
    'itr-filing': {
      title: 'Income Tax Return Filing',
      price: '₹2,499',
      includes: ['Salary/Business Income', 'Tax Computation', 'Loss Carry Forward', 'Expert Verification'],
      desc: 'Maximise your refunds and stay compliant with local tax laws using our forensic-level ITR services.'
    }
    // Default fallback values are used if not in database
  };

  const currentService = serviceDatabase[serviceId] || {
    title: serviceId ? serviceId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'Professional Service',
    price: 'Contact Us',
    includes: ['Expert Consultation', 'Detailed Compliance Check', 'Document Verification', 'Direct Dashboard Support'],
    desc: 'Empowering your business with high-precision financial and legal support tailored for modern growth.'
  };

  return (
    <div style={{ position: 'relative', background: 'var(--bg-dark)' }}>
      <Navbar />
      
      <main style={{ paddingTop: '160px', paddingBottom: '100px' }}>
        {/* Header Hero */}
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', marginBottom: '5rem' }}>
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             style={{ textAlign: 'center' }}
           >
              <h1 style={{ fontFamily: 'var(--heading-font)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginBottom: '1.5rem', fontWeight: '800' }}>
                {currentService.title}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '850px', margin: '0 auto', lineHeight: 1.6 }}>
                {currentService.desc}
              </p>
           </motion.div>
        </div>

        {/* Content & Action Grid */}
        <div className="container" style={{ maxWidth: '1260px', margin: '0 auto', padding: '0 2rem', display: 'grid', gridTemplateColumns: '1fr 420px', gap: '5rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {/* Value Proposition */}
            <div className="glass-panel" style={{ padding: '3.5rem' }}>
              <h2 style={{ marginBottom: '2.5rem', fontSize: '2rem' }}>Experience Strategic <span className="gradient-text">Excellence</span></h2>
              <div style={{ display: 'grid', gap: '2.5rem' }}>
                {[
                  { icon: Shield, t: "Compliance Lock", d: "Zero-error filings with our dual-verification system and automated deadline tracking." },
                  { icon: Zap, t: "Accelerated Growth", d: "We handle the paperwork so you can focus 100% on your business and fundraising." },
                  { icon: Target, t: "Forensic Precision", d: "Every document is reviewed by senior CAs to ensure 100% regulatory alignment." }
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1.5rem' }}>
                     <div style={{ padding: '14px', background: 'rgba(217, 70, 239, 0.08)', border: '1px solid rgba(217, 70, 239, 0.1)', color: 'var(--primary)', borderRadius: '16px', height: 'fit-content' }}>
                       <item.icon size={28} />
                     </div>
                     <div>
                        <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '700' }}>{item.t}</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6 }}>{item.d}</p>
                     </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step Walkthrough */}
            <div style={{ padding: '1rem' }}>
               <h3 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Seamless Implementation Path</h3>
               <div style={{ display: 'grid', gap: '1.5rem' }}>
                 {['Free Strategic Consultation', 'Secure Document Upload', 'Drafting & Regulatory Submission', 'Final Certification & Support'].map((step, i) => (
                   <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', background: 'rgba(255,255,255,0.02)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
                      <div style={{ width: '32px', height: '32px', background: 'var(--primary)', color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '0.9rem' }}>{i + 1}</div>
                      <span style={{ fontSize: '1rem', color: '#fff', fontWeight: '500' }}>{step}</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Action Sidebar: Pricing + Form */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Integrated Pricing Card */}
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="glass-panel" 
               style={{ padding: '2.5rem', background: 'linear-gradient(135deg, rgba(217, 70, 239, 0.08) 0%, transparent 100%)', borderColor: 'rgba(217, 70, 239, 0.2)' }}
            >
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary)', marginBottom: '1.5rem' }}>
                  <CreditCard size={20} />
                  <span style={{ fontWeight: '800', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Transparent Pricing</span>
               </div>
               <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '2rem' }}>
                  <span style={{ fontSize: '3rem', fontWeight: '800', color: '#fff' }}>{currentService.price}</span>
                  <span style={{ color: 'var(--text-muted)' }}>/ Startup</span>
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                  {currentService.includes.map((incl, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>
                       <CheckCircle size={14} color="var(--primary)" /> {incl}
                    </div>
                  ))}
               </div>
               <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>* Statutory government fees applied at actuals.</p>
            </motion.div>

            {/* Conversion Form */}
            <div style={{ position: 'sticky', top: '100px' }}>
              <EnquiryForm 
                title="Direct Inquiry" 
                subtitle="Expert response within 6 hours." 
              />
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
