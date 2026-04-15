import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Bell, User, Clock, Briefcase, ChevronDown, 
  TrendingUp, Zap, MessageCircle, Phone, FileText, LogOut, ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { mockCases } from '../data/mockData';

const CADashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('NEW');
  const [searchQuery, setSearchQuery] = useState('');
  const [profileState] = useState(() => {
    const saved = localStorage.getItem('caProfile');
    return saved ? JSON.parse(saved) : null;
  });
  
  useEffect(() => {
    if (!profileState) {
      // Default fallback if someone hits page directly without login
      navigate('/login');
    }
  }, [profileState, navigate]);

  // Tabs configuration reflecting the strict workflow
  const tabs = [
    { id: 'NEW', label: 'New / Received', filter: ['DOCUMENTS_RECEIVED'] },
    { id: 'PENDING', label: 'Pending Items', filter: ['DOCUMENTS_PENDING', 'VERIFIED', 'QUOTATION_SENT'] },
    { id: 'READY', label: 'Execution', filter: ['PAYMENT_DONE', 'IN_PROGRESS', 'CLIENT_APPROVAL'] },
    { id: 'COMPLETED', label: 'Completed', filter: ['COMPLETED', 'SUBMITTED'] }
  ];

  const statusThemes = {
    'DOCUMENTS_RECEIVED': { color: '#D946EF', label: 'Docs Received' },
    'DOCUMENTS_PENDING': { color: '#ef4444', label: 'Docs Pending' },
    'VERIFIED': { color: '#F59E0B', label: 'Verified (Ready to Quote)' },
    'QUOTATION_SENT': { color: '#8B5CF6', label: 'Waiting on Payment' },
    'PAYMENT_DONE': { color: '#3B82F6', label: 'Payment Done (Ready)' },
    'IN_PROGRESS': { color: '#10B981', label: 'In Execution' },
    'CLIENT_APPROVAL': { color: '#F59E0B', label: 'Client Approval' },
    'SUBMITTED': { color: '#059669', label: 'Submitted on Portal' },
    'COMPLETED': { color: '#059669', label: 'Completed' }
  };

  const hydratedCases = mockCases
    .map(c => {
      try {
        const savedWorkflow = JSON.parse(localStorage.getItem(`workflow_${c.id}`));
        if (savedWorkflow && c.workProgress) {
          const newProgress = c.workProgress.map((step, idx) => {
            const lsStatus = savedWorkflow[idx];
            if (lsStatus) {
              return { ...step, status: lsStatus };
            }
            return step;
          });
          
          const hasInProgress = newProgress.some(s => s.status === 'IN_PROGRESS');
          if (!hasInProgress) {
             const firstPending = newProgress.findIndex(s => s.status === 'PENDING');
             if (firstPending !== -1) {
                 newProgress[firstPending].status = 'IN_PROGRESS';
             }
          }
          
          return { ...c, workProgress: newProgress };
        }
      } catch {
        // Silently fail if workflow data is invalid, fall back to original case
      }
      return c;
    });

  const filteredCases = hydratedCases.filter(c => {
    const q = searchQuery.toLowerCase();
    const tabFilter = tabs.find(t => t.id === activeTab).filter;
    
    const matchesSearch = !q || 
         (c.name && c.name.toLowerCase().includes(q)) || 
         (c.service && c.service.toLowerCase().includes(q)) || 
         (c.message && c.message.toLowerCase().includes(q)) ||
         (c.id && c.id.toLowerCase().includes(q));
         
    // Global search: Ignore tab if user is actively searching
    const matchesTab = q ? true : tabFilter.includes(c.status);
    
    return matchesTab && matchesSearch;
  });

  const goToCaseDetails = (id) => {
    navigate(`/dashboard/ca/case/${id}`);
  };
  
  const handleLogout = () => {
    localStorage.removeItem('caProfile');
    navigate('/');
  };

  const isProfileIncomplete = profileState && profileState.isNew && !profileState.completed;

  if (!profileState) return null; // Loading state

  return (
    <div style={{ minHeight: '100vh', background: '#050110', color: '#fff' }}>
      <Navbar />
      
      <main style={{ paddingTop: '140px', paddingBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 3rem' }}>
          
          <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
             <div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--heading-font)' }}>CA <span className="gradient-text">Dashboard</span></h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Welcome back, {profileState.name}</p>
             </div>
             
             <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                {!isProfileIncomplete && (
                  <div style={{ position: 'relative' }}>
                     <Search size={18} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                     <input 
                        type="text" 
                        placeholder="Search cases..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ padding: '14px 14px 14px 3.5rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '16px', color: '#fff', width: '320px', outline: 'none' }} 
                     />
                  </div>
                )}
                
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--glass-border)', cursor: 'pointer' }}>
                   <Bell size={20} />
                </div>
                <div 
                   onClick={() => navigate('/dashboard/ca/profile')} 
                   style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(139, 92, 246, 0.2)', cursor: 'pointer', color: 'var(--primary)' }}
                   title="Profile"
                >
                   <User size={20} />
                </div>
                <div 
                   onClick={handleLogout} 
                   style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(239, 68, 68, 0.2)', cursor: 'pointer', color: '#ef4444' }}
                   title="Logout"
                >
                   <LogOut size={20} />
                </div>
             </div>
          </header>

          {isProfileIncomplete ? (
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="glass-panel"
               style={{ padding: '5rem 3rem', textAlign: 'center', border: '1px solid var(--primary)', background: 'rgba(139, 92, 246, 0.05)' }}
            >
               <div style={{ width: '80px', height: '80px', background: 'var(--primary)', borderRadius: '50%', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 <User size={40} color="#000" />
               </div>
               <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1rem' }}>Complete Your Professional Profile</h2>
               <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '1.1rem', lineHeight: '1.6' }}>
                  Welcome to the Finerva Network! Before you can start receiving cases and client assignments, please complete your CA profile with your membership details and experience.
               </p>
               <button 
                  onClick={() => navigate('/dashboard/ca/profile')}
                  className="btn-primary" 
                  style={{ padding: '16px 32px', fontSize: '1.1rem', display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}
               >
                  Setup Profile Now <ArrowRight size={20} />
               </button>
            </motion.div>
          ) : (
            <>
              {/* TABS Navigation */}
              <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--glass-border)', marginBottom: '2.5rem' }}>
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent',
                      color: activeTab === tab.id ? '#fff' : 'var(--text-muted)',
                      padding: '1rem 2rem',
                      fontSize: '1rem',
                      fontWeight: activeTab === tab.id ? '600' : '400',
                      cursor: 'pointer',
                      transition: '0.3s'
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '4rem' }}>
                 <section style={{ display: 'grid', gap: '1.5rem', alignContent: 'start' }}>
                    <AnimatePresence mode="popLayout">
                       {filteredCases.length === 0 ? (
                         <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                           <p>No cases found in this section.</p>
                         </div>
                       ) : (
                         filteredCases.map((e) => (
                           <motion.div 
                              key={e.id}
                              layout
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className="glass-panel"
                              style={{ padding: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: '0.2s', border: '1px solid var(--glass-border)' }}
                              onClick={() => goToCaseDetails(e.id)}
                              whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.15)' }}
                            >
                               <div style={{ display: 'flex', gap: '2rem' }}>
                                  <div style={{ width: '60px', height: '60px', background: 'rgba(217, 70, 239, 0.05)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(217, 70, 239, 0.2)' }}>
                                     <User size={28} color="var(--primary)" />
                                  </div>
                                  <div>
                                     <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                                        <h3 style={{ fontSize: '1.3rem', fontWeight: '700' }}>{e.name}</h3>
                                        <div style={{ padding: '4px 10px', background: `${statusThemes[e.status]?.color || '#888'}15`, color: statusThemes[e.status]?.color || '#888', borderRadius: '100px', fontSize: '0.65rem', fontWeight: '800', border: `1px solid ${statusThemes[e.status]?.color || '#888'}30`, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                           {statusThemes[e.status]?.label || e.status}
                                        </div>
                                     </div>
                                     <div style={{ display: 'flex', gap: '2rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16} /> {e.date}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Briefcase size={16} /> {e.service}</span>
                                     </div>
                                     
                                     {e.service === 'Company Incorporation' && e.workProgress && e.workProgress.length > 0 && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                           <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>Current Step:</div>
                                           {e.workProgress.map((step, idx) => {
                                             if (step.status === 'IN_PROGRESS' || (idx === 0 && e.workProgress.every(s => s.status === 'PENDING'))) {
                                               return (
                                                 <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                   <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#F59E0B' }}>{idx + 1}.</span>
                                                   <span style={{ fontSize: '0.8rem', color: '#fff' }}>{step.step.split(' - ')[0] || step.step}</span>
                                                 </div>
                                               );
                                             }
                                             return null;
                                           })}
                                           {e.workProgress.every(s => s.status === 'COMPLETED') && (
                                             <div style={{ fontSize: '0.8rem', color: '#10B981', fontWeight: '600' }}>✓ All Steps Completed</div>
                                           )}
                                        </div>
                                     )}
                                  </div>
                               </div>

                               <div>
                                  <button className="btn-outline" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
                                    View Details &rarr;
                                  </button>
                               </div>
                            </motion.div>
                         ))
                       )}
                    </AnimatePresence>
                 </section>

                 <aside style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="glass-panel" style={{ padding: '2.5rem' }}>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                          <TrendingUp size={24} color="var(--primary)" />
                          <h3 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Company Registrations</h3>
                       </div>
                       <div style={{ display: 'grid', gap: '1.5rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                             <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Active Cases</span>
                             <span style={{ fontWeight: '700' }}>{filteredCases.filter(c => c.status !== 'COMPLETED').length}</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                             <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Completed Cases</span>
                             <span style={{ fontWeight: '700' }}>{filteredCases.filter(c => c.status === 'COMPLETED').length}</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem' }}>
                             <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Avg Progress</span>
                             <span style={{ fontWeight: '700', color: '#10B981' }}>
                               {filteredCases.length > 0 
                                 ? Math.round(
                                     filteredCases.reduce((sum, c) => {
                                       const completedSteps = c.workProgress?.filter(s => s.status === 'COMPLETED').length || 0;
                                       return sum + (completedSteps / 7 * 100);
                                     }, 0) / filteredCases.length
                                   )
                                 : 0
                               }%
                             </span>
                          </div>
                       </div>
                    </div>
                 </aside>
              </div>
            </>
          )}

        </div>
      </main>
    </div>
  );
};

export default CADashboard;
