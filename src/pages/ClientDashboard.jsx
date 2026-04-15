import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, CreditCard, Clock, MessageSquare, 
  Upload, Download, CheckCircle, ChevronRight,
  Shield, Info, Phone, Mail, User
} from 'lucide-react';
import Navbar from '../components/Navbar';

const ClientDashboard = () => {
  const activeProject = {
    service: 'Private Limited Registration',
    id: '#VCA-7842',
    status: 'IN PROGRESS',
    progress: 65,
    assignedCA: { name: 'CA Ravi Teja', phone: '+91 97000 00000', email: 'ravi@finerva.in' },
    steps: [
      { t: 'Submission', d: 'Enquiry received', state: 'done' },
      { t: 'Consultation', d: 'Expert discussion', state: 'done' },
      { t: 'Documentation', d: 'Pending verification', state: 'active' },
      { t: 'Filing', d: 'ROC Submission', state: 'pending' },
      { t: 'Completion', d: 'Certification', state: 'pending' }
    ]
  };

  return (
    <div style={{ minHeight: '100vh', background: '#050112', color: '#fff' }}>
      <Navbar />
      
      <main style={{ paddingTop: '140px', paddingBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 3rem' }}>
          
          <header style={{ marginBottom: '3.5rem' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--primary)', fontWeight: '800', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1rem' }}>
                <Shield size={16} /> SECURE CLIENT ACCESS
             </div>
             <h1 style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--heading-font)' }}>Welcome Back, <span className="gradient-text">Rahul</span>.</h1>
          </header>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '3rem' }}>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                {/* Active Project Progress */}
                <div className="glass-panel" style={{ padding: '3.5rem', position: 'relative' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3.5rem' }}>
                      <div>
                         <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', fontWeight: '700', marginBottom: '0.5rem' }}>ACTIVE SERVICE</div>
                         <h2 style={{ fontSize: '1.75rem', fontWeight: '800' }}>{activeProject.service}</h2>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                         <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)' }}>{activeProject.progress}%</div>
                         <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Project ID: {activeProject.id}</div>
                      </div>
                   </div>

                   {/* Stepper Infrastructure */}
                   <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                      <div style={{ position: 'absolute', top: '24px', left: '0', width: '100%', height: '2px', background: 'rgba(255,255,255,0.05)', zIndex: 0 }}></div>
                      <div style={{ position: 'absolute', top: '24px', left: '0', width: '65%', height: '2px', background: 'var(--primary)', zIndex: 1, boxShadow: '0 0 10px var(--primary)' }}></div>
                      
                      {activeProject.steps.map((step, i) => (
                        <div key={i} style={{ flex: 1, textAlign: 'center', position: 'relative', zIndex: 2 }}>
                           <div style={{ 
                             width: '50px', 
                             height: '50px', 
                             margin: '0 auto 1.5rem auto',
                             background: step.state === 'done' ? 'var(--primary)' : step.state === 'active' ? '#050112' : 'rgba(255,255,255,0.05)',
                             border: `2px solid ${step.state === 'done' || step.state === 'active' ? 'var(--primary)' : 'transparent'}`,
                             borderRadius: '50%',
                             display: 'flex',
                             alignItems: 'center',
                             justifyContent: 'center',
                             color: step.state === 'done' ? '#000' : step.state === 'active' ? 'var(--primary)' : 'rgba(255,255,255,0.2)'
                           }}>
                              {step.state === 'done' ? <CheckCircle size={24} /> : i + 1}
                           </div>
                           <div style={{ fontSize: '0.9rem', fontWeight: '700', marginBottom: '0.25rem', color: step.state === 'pending' ? 'rgba(255,255,255,0.3)' : '#fff' }}>{step.t}</div>
                           <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{step.d}</div>
                        </div>
                      ))}
                   </div>
                </div>

                {/* Documentation Vault */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                   <div className="glass-panel" style={{ padding: '2.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                         <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Document Vault</h3>
                         <Upload size={20} color="var(--primary)" style={{ cursor: 'pointer' }} />
                      </div>
                      <div style={{ display: 'grid', gap: '1rem' }}>
                         {[
                           { name: 'PAN Card Copy', status: 'VERIFIED', icon: Shield, color: '#10B981' },
                           { name: 'Aadhar Card', status: 'VERIFIED', icon: Shield, color: '#10B981' },
                           { name: 'Utility Bill', status: 'ACTION REQ', icon: Info, color: '#F59E0B' }
                         ].map((doc, i) => (
                           <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
                              <FileText size={18} color="rgba(255,255,255,0.4)" />
                              <div style={{ flex: 1, fontSize: '0.9rem', fontWeight: '600' }}>{doc.name}</div>
                              <div style={{ fontSize: '0.7rem', fontWeight: '800', color: doc.color }}>{doc.status}</div>
                           </div>
                         ))}
                      </div>
                   </div>

                   <div className="glass-panel" style={{ padding: '2.5rem' }}>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '2rem' }}>Payment Activity</h3>
                      <div style={{ display: 'grid', gap: '1rem' }}>
                         {[
                           { id: '#INV-902', amount: '₹14,999', status: 'PAID', date: 'April 02' },
                           { id: '#INV-112', amount: '₹2,499', status: 'PENDING', date: 'April 15' }
                         ].map((inv, i) => (
                           <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
                              <CreditCard size={18} color="rgba(255,255,255,0.4)" />
                              <div style={{ flex: 1 }}>
                                 <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>{inv.amount}</div>
                                 <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{inv.id} • {inv.date}</div>
                              </div>
                              <div style={{ fontSize: '0.75rem', fontWeight: '800', color: inv.status === 'PAID' ? '#10B981' : '#F59E0B' }}>{inv.status}</div>
                           </div>
                         ))}
                      </div>
                      <button className="btn-primary" style={{ width: '100%', marginTop: '1.5rem', padding: '0.75rem', fontSize: '0.85rem' }}>Pay Outstandings</button>
                   </div>
                </div>
             </div>

             {/* Assigned Expert Sidebar */}
             <aside style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center' }}>
                   <div style={{ width: '100px', height: '100px', borderRadius: '24px', background: 'rgba(217, 70, 239, 0.1)', border: '1px solid rgba(217, 70, 239, 0.2)', margin: '0 auto 1.5rem auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <User size={48} color="var(--primary)" />
                   </div>
                   <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{activeProject.assignedCA.name}</h3>
                   <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '2rem' }}>Senior Compliance Specialist</p>
                   
                   <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <button style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', cursor: 'pointer' }}>
                         <MessageSquare size={18} />
                      </button>
                      <button style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', cursor: 'pointer' }}>
                         <Phone size={18} />
                      </button>
                   </div>
                </div>

                <div className="glass-panel" style={{ padding: '2rem' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                      <Clock size={16} color="var(--primary)" />
                      <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>Upcoming Deadlines</span>
                   </div>
                   <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      ROC Annual Filing is due by **April 30th**. Please upload your bank statements.
                   </div>
                </div>
             </aside>

          </div>
        </div>
      </main>
    </div>
  );
};

export default ClientDashboard;
