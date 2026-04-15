import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, Users, DollarSign, Activity, 
  ArrowUpRight, BarChart, Bell
} from 'lucide-react';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Enquiries', val: '1,284', change: '+12.5%', icon: Users, color: '#D946EF' },
    { label: 'Conversion Rate', val: '64.2%', change: '+4.3%', icon: Activity, color: '#3B82F6' },
    { label: 'Total Revenue', val: '₹42.8L', change: '+18.2%', icon: DollarSign, color: '#10B981' },
    { label: 'Market Reach', val: '12 States', change: '+2', icon: TrendingUp, color: '#8B5CF6' }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#05010d', color: '#fff' }}>
      <Navbar />
      
      <main style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 3rem' }}>
          
          {/* Header */}
          <header style={{ marginBottom: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
             <div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--heading-font)' }}>Admin <span className="gradient-text">Command Center</span></h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Global performance metrics and organizational oversight.</p>
             </div>
             <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="glass-panel" style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600' }}>
                   <BarChart size={18} /> Export Reports
                </button>
                <div style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--glass-border)' }}>
                   <Bell size={20} />
                </div>
             </div>
          </header>

          {/* Quick Metrics Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
             {stats.map((s, i) => (
               <motion.div 
                 key={i}
                 whileHover={{ y: -5 }}
                 className="glass-panel" 
                 style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}
               >
                  <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', background: `radial-gradient(circle, ${s.color}15 0%, transparent 70%)`, filter: 'blur(30px)' }}></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                     <div style={{ width: '48px', height: '48px', background: `${s.color}15`, color: s.color, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${s.color}30` }}>
                        <s.icon size={24} />
                     </div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#10B981', fontSize: '0.85rem', fontWeight: '800' }}>
                        {s.change} <ArrowUpRight size={14} />
                     </div>
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.25rem' }}>{s.val}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: '700' }}>{s.label}</div>
               </motion.div>
             ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '3rem' }}>
             
             {/* Main Chart/Graph Area (Stylized) */}
             <div className="glass-panel" style={{ padding: '3rem', minHeight: '400px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                   <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Revenue Growth <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '400', marginLeft: '1rem' }}>Last 30 Days</span></h3>
                   <div style={{ display: 'flex', gap: '0.5rem', padding: '6px', background: 'rgba(255,255,255,0.03)', borderRadius: '10px' }}>
                      {['Daily', 'Weekly', 'Monthly'].map((t, i) => (
                        <button key={i} style={{ padding: '6px 14px', borderRadius: '8px', border: 'none', background: i === 1 ? 'var(--primary)' : 'transparent', color: i === 1 ? '#000' : '#fff', fontSize: '0.75rem', fontWeight: '800', cursor: 'pointer' }}>{t}</button>
                      ))}
                   </div>
                </div>
                
                {/* Stylized Data Viz Visualization */}
                <div style={{ width: '100%', height: '300px', position: 'relative', display: 'flex', alignItems: 'flex-end', gap: '2rem', paddingBottom: '2rem' }}>
                   {[0.4, 0.6, 0.5, 0.8, 0.7, 0.9, 1.0].map((h, i) => (
                     <div key={i} style={{ flex: 1, position: 'relative' }}>
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${h * 100}%` }}
                          transition={{ delay: i * 0.1, duration: 1 }}
                          style={{ 
                            width: '100%', 
                            background: 'linear-gradient(to top, rgba(217, 70, 239, 0.2), var(--primary))', 
                            borderRadius: '8px 8px 0 0',
                            boxShadow: '0 0 20px rgba(217, 70, 239, 0.2)'
                          }}
                        />
                        <div style={{ position: 'absolute', bottom: '-2rem', left: '50%', transform: 'translateX(-50%)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>M{i+1}</div>
                     </div>
                   ))}
                </div>
             </div>

             {/* Recent Activities / Lead Feed */}
             <div className="glass-panel" style={{ padding: '2.5rem' }}>
                <h3 style={{ marginBottom: '2rem', fontSize: '1.25rem' }}>Regional Enquiries</h3>
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                   {[
                     { area: 'Mumbai, MH', service: 'Pvt Ltd Reg', time: '12m ago', color: '#3B82F6' },
                     { area: 'Bangalore, KA', service: 'Audit Compliance', time: '45m ago', color: '#10B981' },
                     { area: 'Hyderabad, TS', service: 'ITR Service', time: '3h ago', color: '#8B5CF6' },
                     { area: 'Delhi, NCR', service: 'GST Setup', time: '5h ago', color: '#D946EF' }
                   ].map((lead, i) => (
                     <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1rem', borderRadius: '16px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.01)' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${lead.color}15`, border: `1px solid ${lead.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: lead.color }}>
                           <Activity size={18} />
                        </div>
                        <div style={{ flex: 1 }}>
                           <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{lead.area}</div>
                           <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{lead.service}</div>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', fontWeight: '600' }}>{lead.time}</div>
                     </div>
                   ))}
                </div>
                <button className="btn-primary" style={{ width: '100%', marginTop: '2rem', padding: '1rem', background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)' }}>
                   View Strategic Map
                </button>
             </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
