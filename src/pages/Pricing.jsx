import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Check, Zap, Shield, Building2, Star, HelpCircle } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Essential',
      price: '₹14,999',
      period: 'One-time',
      desc: 'Perfect for new startups and solo entrepreneurs.',
      features: [
        'Pvt Ltd Registration',
        'Digital Signature (DSC)',
        'Director Identification (DIN)',
        'Name Approval (RUN)',
        'Standard MOA & AOA',
        'ROC Filing Assistance'
      ],
      icon: Zap,
      accent: 'rgba(255, 255, 255, 0.05)',
      popular: false
    },
    {
      name: 'Compliance Pro',
      price: '₹2,499',
      period: 'Per Month',
      desc: 'Complete annual compliance and tax management.',
      features: [
        'Annual ROC Filing',
        'Monthly GST Returns',
        'Income Tax Return (ITR)',
        'Statutory Audit Support',
        'Dedicated Relationship Manager',
        'Unlimited Expert Consultations'
      ],
      icon: Star,
      accent: 'linear-gradient(135deg, rgba(217, 70, 239, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
      popular: true
    },
    {
      name: 'Custom',
      price: 'Contact Us',
      period: 'Enterprise',
      desc: 'Solutions for larger enterprises and complex groups.',
      features: [
        'Multi-city GST Registration',
        'Internal Audit & Controls',
        'FEMA Compliance',
        'Mergers & Acquisitions',
        'Virtual CFO Services',
        'Customized Dashboards'
      ],
      icon: Building2,
      accent: 'rgba(255, 255, 255, 0.05)',
      popular: false
    }
  ];

  return (
    <div style={{ position: 'relative', background: 'var(--bg-dark)', minHeight: '100vh' }}>
      <Navbar />

      <main style={{ paddingTop: '160px', paddingBottom: '100px' }}>
        {/* Header Section */}
        <section className="container" style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', marginBottom: '80px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 style={{ fontFamily: 'var(--heading-font)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Transparent <span className="gradient-text">Pricing</span> <br /> For Every Stage.
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
              Whether you're registering your first company or managing a growing enterprise, our plans ensure total compliance with no hidden fees.
            </p>
          </motion.div>
        </section>

        {/* Pricing Cards */}
        <section className="container" style={{ maxWidth: '1260px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel"
              style={{
                position: 'relative',
                padding: '3rem 2.5rem',
                background: plan.accent,
                borderColor: plan.popular ? 'var(--primary)' : 'var(--glass-border)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
              }}
            >
              {plan.popular && (
                <div style={{ position: 'absolute', top: '20px', right: '-35px', background: 'var(--primary)', color: '#000', fontWeight: '700', fontSize: '0.75rem', padding: '5px 40px', transform: 'rotate(45deg)', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
                  MOST POPULAR
                </div>
              )}

              <div style={{ marginBottom: '2.5rem' }}>
                <div style={{ width: '56px', height: '56px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: plan.popular ? 'var(--primary)' : '#fff' }}>
                  <plan.icon size={28} />
                </div>
                <h3 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.5rem', fontFamily: 'var(--heading-font)' }}>{plan.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>{plan.desc}</p>
              </div>

              <div style={{ marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                  <span style={{ fontSize: '3rem', fontWeight: '800', color: '#fff' }}>{plan.price}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>/ {plan.period}</span>
                </div>
              </div>

              <div style={{ flex: 1, marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: '20px', height: '20px', background: 'rgba(217, 70, 239, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.8)' }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                className={plan.popular ? 'btn-primary' : 'btn-outline'} 
                style={{ width: '100%', padding: '15px', borderRadius: '14px', fontSize: '1rem', fontWeight: '700', textDecoration: 'none', display: 'flex', justifyContent: 'center' }}
              >
                Choose {plan.name}
              </button>
            </motion.div>
          ))}
        </section>

        {/* Company Registration Workflow Section */}
        <section className="container" style={{ maxWidth: '1200px', margin: '120px auto 0 auto', paddingBottom: '80px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <h2 style={{ fontFamily: 'var(--heading-font)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Company Registration <span className="gradient-text">Workflow</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
              Here's how we guide you through the complete 8-step company incorporation process.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {[
              {
                step: 1,
                title: 'Collect All Documents',
                desc: 'Gather PAN, Aadhaar, photos, address proof, and office proof from all directors.',
                icon: '📋'
              },
              {
                step: 2,
                title: 'Get DSC + DIN',
                desc: 'Obtain Digital Signature Certificates and Director Identification Numbers for all directors.',
                icon: '🔐'
              },
              {
                step: 3,
                title: 'Register on MCA Portal',
                desc: 'Create and set up your Ministry of Corporate Affairs portal account.',
                icon: '🌐'
              },
              {
                step: 4,
                title: 'Reserve Company Name',
                desc: 'Submit the RUN form to reserve your desired company name with the ROC.',
                icon: '✍️'
              },
              {
                step: 5,
                title: 'Draft MoA & AoA',
                desc: 'Prepare Memorandum and Articles of Association with digital signatures.',
                icon: '📄'
              },
              {
                step: 6,
                title: 'Fill SPICe+ Form',
                desc: 'Complete and upload the SPICe+ form with all required documents to MCA.',
                icon: '📝'
              },
              {
                step: 7,
                title: 'ROC Approval & CoI',
                desc: 'Receive final ROC approval and your Certificate of Incorporation.',
                icon: '✅'
              },
              {
                step: 8,
                title: 'Final Draft & Document Sharing',
                desc: 'Upload finalized documents and share with client through email and WhatsApp for easy access and reference.',
                icon: '📨'
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="glass-panel"
                style={{
                  padding: '2rem',
                  display: 'flex',
                  gap: '2rem',
                  alignItems: 'flex-start',
                  borderLeft: `4px solid var(--primary)`,
                  position: 'relative'
                }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '12px',
                  background: 'rgba(217, 70, 239, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  flexShrink: 0
                }}>
                  {item.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                    Step {item.step}: {item.title}
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container" style={{ maxWidth: '900px', margin: '120px auto 0 auto', textAlign: 'center' }}>
          <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', background: 'linear-gradient(135deg, rgba(217, 70, 239, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1rem' }}>Ready to Get Started?</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.6 }}>
              Choose the plan that fits your needs and start your journey with Virtual CA on the path to a fully compliant business.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="/contact" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '15px 30px', fontSize: '1rem', textDecoration: 'none' }}>
                Get Started Now
              </a>
              <a href="/company-registration-guide" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '15px 30px', fontSize: '1rem', textDecoration: 'none' }}>
                View Registration Guide
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;

