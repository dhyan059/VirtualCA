import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CompanyRegistrationGuide = () => {
  const [expandedStep, setExpandedStep] = useState(null);

  const workflowSteps = [
    {
      step: 1,
      title: 'Collect All Documents',
      subtitle: 'Documents Required from All Directors',
      description: 'Gather all necessary documents from each director/partner before proceeding.',
      details: [
        'Aadhaar Card (Copy)',
        'PAN Card (Copy)',
        'Passport size photographs (4 copies per person)',
        'Address Proof (Electricity Bill, Ration Card, or Phone Bill)',
        'Office/Registered Address Proof (Rental agreement, no-objection letter, or utility bill)',
        'Incorporation certificate (if any partner is a company)',
        'Digital Signature Certificate (if available)'
      ],
      timeline: '3-5 days',
      color: '#3B82F6',
      icon: '📋'
    },
    {
      step: 2,
      title: 'Get DSC + DIN for Directors',
      subtitle: 'Digital Infrastructure Setup',
      description: 'Apply for Digital Signature Certificate and Director Identification Number.',
      details: [
        'DSC (Digital Signature Certificate): Electronic signature for government portals',
        'DIN (Director Identification Number): Unique identifier for company directors',
        'Apply through authorized certifying agencies (e.g., MeritDocs, eMudhra)',
        'DSC generated via Class 3 Digital Signature',
        'DIN allocated by Director Identification Number System (DINS)'
      ],
      timeline: '5-7 days',
      color: '#8B5CF6',
      icon: '🔐'
    },
    {
      step: 3,
      title: 'Register on MCA Portal',
      subtitle: 'Ministry of Corporate Affairs Account Setup',
      description: 'Create and configure your account on the official MCA portal.',
      details: [
        'Visit: https://www.mca.gov.in',
        'Register as a new user with valid email and phone',
        'Verify your email and phone number',
        'Upload your DSC/DIN certificate',
        'Set up your workspace with company details',
        'Configure user roles and permissions'
      ],
      timeline: '1-2 days',
      color: '#06B6D4',
      icon: '🌐'
    },
    {
      step: 4,
      title: 'Reserve Company Name (RUN Form)',
      subtitle: 'Name Approval from Registrar of Companies',
      description: 'Submit RUN (Reserve Unique Name) form to get your company name approved.',
      details: [
        'Form: RUN (Form 1 - eForm for name approval)',
        'Suggest 3-5 company name options (in order of preference)',
        'Filing fee: ₹1000-₹1500 (approx)',
        'Processing time: 1-3 days',
        'Names must comply with Company Name Guidelines, 2014',
        'Avoid generic names or names similar to existing companies'
      ],
      timeline: '2-4 days',
      color: '#F59E0B',
      icon: '✍️'
    },
    {
      step: 5,
      title: 'Draft MoA & AoA',
      subtitle: 'Memorandum & Articles of Association',
      description: 'Prepare constitutional documents with digital signatures from all directors.',
      details: [
        'MoA (Memorandum of Association): Company objectives and scope',
        'AoA (Articles of Association): Internal management rules',
        'Must be drafted as per Companies Act, 2013',
        'All directors must digitally sign using their DSC',
        'Notarization may be required in some cases',
        'Standard templates available on MCA website',
        'Authorized Capital must be clearly specified'
      ],
      timeline: '3-5 days',
      color: '#EC4899',
      icon: '📄'
    },
    {
      step: 6,
      title: 'Fill & Upload SPICe+ Form',
      subtitle: 'Simplified Proforma for INC (SPICe+) Filing',
      description: 'Complete SPICe+ form with all documents and upload to MCA portal.',
      details: [
        'Form: SPICe+ (Simplified Proforma for Incorporation)',
        'Includes company details, directors info, registered office',
        'Upload digitally signed MoA & AoA',
        'Upload attachments: DSC, PAN, Aadhaar, Photos, Address proof',
        'Filing fee varies based on authorized capital (₹500-₹4500)',
        'E-sign the form using director\'s DSC',
        'Multiple directors must e-sign simultaneously'
      ],
      timeline: '1-2 days',
      color: '#10B981',
      icon: '📝'
    },
    {
      step: 7,
      title: 'ROC Approval & Certificate of Incorporation',
      subtitle: 'Final Approval and Company Registration',
      description: 'Receive final ROC approval and your official Certificate of Incorporation.',
      details: [
        'ROC processes the SPICe+ within 1-3 days typically',
        'Verification of company name and documents',
        'Certificate of Incorporation (CoI) is issued',
        'Registration number allocated (e.g., U74900DL2024ABC1234)',
        'PAN automatically generated for the company',
        'Company can now open bank accounts and conduct business',
        'Copy of CoI can be digitally downloaded from MCA website'
      ],
      timeline: '2-5 days',
      color: '#059669',
      icon: '✅'
    }
  ];

  const totalTimeline = '17-35 days (typically 3-4 weeks)';

  return (
    <div style={{ position: 'relative', background: 'var(--bg-dark)', minHeight: '100vh' }}>
      <Navbar />

      <main style={{ paddingTop: '160px', paddingBottom: '100px' }}>
        {/* Header */}
        <section className="container" style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', marginBottom: '80px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 style={{ fontFamily: 'var(--heading-font)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Company Registration <span className="gradient-text">Complete Guide</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
              A detailed walkthrough of all 7 steps required for company incorporation in India. We handle each step meticulously to ensure smooth registration.
            </p>
          </motion.div>
        </section>

        {/* Overview Cards */}
        <section className="container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '80px' }}>
          {[
            { icon: '⏱️', label: 'Total Timeline', value: totalTimeline },
            { icon: '💰', label: 'Service Cost', value: '₹14,999 - ₹25,000' },
            { icon: '✅', label: 'Documents Required', value: '10-15 documents' },
            { icon: '📋', label: 'Steps', value: '7 major steps' }
          ].map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel"
              style={{ padding: '2rem', textAlign: 'center' }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{card.icon}</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{card.label}</p>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#fff' }}>{card.value}</h3>
            </motion.div>
          ))}
        </section>

        {/* Workflow Steps - Expandable Accordion */}
        <section className="container" style={{ maxWidth: '900px', margin: '0 auto', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '3rem', textAlign: 'center' }}>
            Detailed <span className="gradient-text">Step-by-Step Process</span>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {workflowSteps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <div
                  onClick={() => setExpandedStep(expandedStep === idx ? null : idx)}
                  style={{
                    padding: '1.5rem',
                    background: 'rgba(255,255,255,0.03)',
                    border: `1.5px solid ${expandedStep === idx ? item.color : 'rgba(255,255,255,0.1)'}`,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flex: 1 }}>
                      <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '10px',
                        background: `rgba(255,255,255,0.05)`,
                        borderLeft: `4px solid ${item.color}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.8rem',
                        flexShrink: 0
                      }}>
                        {item.icon}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: '600', color: '#fff', marginBottom: '0.3rem' }}>
                          Step {item.step}: {item.title}
                        </h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{item.subtitle}</p>
                        <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'rgba(255,255,255,0.6)' }}>
                            <Clock size={14} /> {item.timeline}
                          </span>
                        </div>
                      </div>
                    </div>
                    {expandedStep === idx ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedStep === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      marginTop: '1rem',
                      padding: '1.5rem',
                      background: 'rgba(255,255,255,0.02)',
                      borderRadius: '12px',
                      borderLeft: `4px solid ${item.color}`
                    }}
                  >
                    <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                      {item.description}
                    </p>

                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <CheckCircle size={18} color={item.color} />
                        What's Involved:
                      </h4>
                      <ul style={{ display: 'grid', gap: '0.8rem', marginLeft: '1.5rem' }}>
                        {item.details.map((detail, dIdx) => (
                          <li key={dIdx} style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.5, listStyleType: 'disc' }}>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div style={{
                      marginTop: '1.5rem',
                      padding: '1rem',
                      background: `rgba(255,255,255,0.03)`,
                      borderRadius: '8px',
                      borderLeft: `3px solid ${item.color}`,
                      display: 'flex',
                      gap: '0.8rem'
                    }}>
                      <Clock size={18} color={item.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>Expected Timeline</p>
                        <p style={{ fontSize: '0.95rem', color: '#fff', fontWeight: '600' }}>{item.timeline}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Important Notes */}
        <section className="container" style={{ maxWidth: '900px', margin: '0 auto', marginBottom: '80px' }}>
          <div className="glass-panel" style={{ padding: '2.5rem', borderLeft: '4px solid #F59E0B' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <AlertCircle size={24} color="#F59E0B" />
              Important Points to Remember
            </h3>
            <ul style={{ display: 'grid', gap: '1rem', marginLeft: '2rem' }}>
              {[
                'All documents must be notarized/attested by authorized persons',
                'Digital signatures (DSC) must be obtained well in advance',
                'Multiple directors need to sign forms simultaneously during e-filing',
                'Company name once approved will be reserved for 120 days',
                'SPICe+ filing must be done within 30 days of name approval',
                'Government fees vary based on authorized capital',
                'Keep a check on MCA portal for approval status regularly'
              ].map((point, idx) => (
                <li key={idx} style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: 1.5, listStyleType: 'disc' }}>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container" style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', background: 'linear-gradient(135deg, rgba(217, 70, 239, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1rem' }}>Ready to Register Your Company?</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.6 }}>
              Let our expert team handle all the complexity. We'll guide you through each step and ensure your registration is completed smoothly and on time.
            </p>
            <a href="/contact" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '15px 30px', fontSize: '1rem', textDecoration: 'none' }}>
              Start Registration Now <CheckCircle size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CompanyRegistrationGuide;
