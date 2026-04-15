import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, IndianRupee, FileText, CheckCircle } from 'lucide-react';
import Navbar from '../../components/Navbar';
import { mockCases, updateCase } from '../../data/mockData';

const Quotation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const caseData = mockCases.find(c => c.id === id);

  const [fee, setFee] = useState(caseData?.quotation?.fee || '');
  const [notes, setNotes] = useState(caseData?.quotation?.notes || '');
  const [sent, setSent] = useState(caseData?.status === 'QUOTATION_SENT' || caseData?.status === 'PAYMENT_DONE' || caseData?.status === 'IN_PROGRESS' || caseData?.status === 'COMPLETED');
  
  const calculatedTax = fee ? Number(fee) * 0.18 : 0;
  const totalAmount = fee ? Number(fee) + calculatedTax : 0;

  const handleSend = (e) => {
    e.preventDefault();
    updateCase(id, {
      status: 'QUOTATION_SENT', 
      quotation: { fee: Number(fee), tax: calculatedTax, notes, status: 'SENT' }
    });
    setSent(true);
  };

  const simulatePayment = () => {
    updateCase(id, {
      status: 'PAYMENT_DONE',
      quotation: { ...caseData.quotation, status: 'PAID' }
    });
    // Hard refresh state for the sake of the demo inside this functional component
    navigate(`/dashboard/ca/case/${id}`);
  };

  if (!caseData) return null;

  return (
    <div style={{ minHeight: '100vh', background: '#050110', color: '#fff' }}>
      <Navbar />
      
      <main style={{ paddingTop: '140px', paddingBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          
          <button 
            onClick={() => navigate(`/dashboard/ca/case/${id}`)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '2rem', fontSize: '0.95rem' }}
          >
            <ArrowLeft size={18} /> Back to Case Actions
          </button>

          <header style={{ marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Service <span className="gradient-text">Quotation</span></h1>
            <p style={{ color: 'var(--text-muted)' }}>Generate formal quote for {caseData.name} ({caseData.service})</p>
          </header>

          {sent && caseData?.status !== 'VERIFIED' ? (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', border: '2px solid rgba(16, 185, 129, 0.3)' }}>
                 <Send size={32} />
              </div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Quotation Sent Successfully!</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>The client has been notified via email and SMS. Waiting on Payment.</p>
              
              {caseData.status === 'QUOTATION_SENT' && (
                <div style={{ padding: '2rem', borderTop: '1px solid var(--glass-border)' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '1rem' }}>* Demo Action: Simulate the client completing the payment *</p>
                  <button onClick={simulatePayment} className="btn-primary" style={{ background: '#3B82F6' }}>
                     Simulate Client Payment <CheckCircle size={18} />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSend} className="glass-panel" style={{ padding: '3rem' }}>
              <div style={{ display: 'grid', gap: '2rem' }}>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Professional Service Fee (Base value in INR)</label>
                  <div style={{ position: 'relative' }}>
                    <IndianRupee size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input 
                      type="number" 
                      required
                      value={fee}
                      onChange={(e) => setFee(e.target.value)}
                      placeholder="e.g. 5000" 
                      style={{ width: '100%', padding: '14px 14px 14px 3rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', outline: 'none' }} 
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Estimated Tax (Automatic 18% GST)</label>
                  <div style={{ position: 'relative' }}>
                    <IndianRupee size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input 
                      type="number" 
                      value={calculatedTax}
                      readOnly
                      style={{ width: '100%', padding: '14px 14px 14px 3rem', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#888', outline: 'none', cursor: 'not-allowed' }} 
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Additional Notes / Terms</label>
                  <div style={{ position: 'relative' }}>
                    <FileText size={18} style={{ position: 'absolute', top: '1rem', left: '1rem', color: 'var(--text-muted)' }} />
                    <textarea 
                      rows="4"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Govt fees extra at actuals." 
                      style={{ width: '100%', padding: '14px 14px 14px 3rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', outline: 'none', resize: 'none' }} 
                    ></textarea>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: '700' }}>
                    Total Est: <span className="gradient-text">₹{totalAmount}</span>
                  </div>
                  <button type="submit" className="btn-primary">
                    Generate & Send <Send size={18} />
                  </button>
                </div>

              </div>
            </form>
          )}

        </div>
      </main>
    </div>
  );
};

export default Quotation;
