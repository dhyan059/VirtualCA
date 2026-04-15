import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, FileText, Download, MessageSquare, Eye, Send, User } from 'lucide-react';
import Navbar from '../../components/Navbar';
import { mockCases, updateCase } from '../../data/mockData';

const DocumentVerification = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const caseData = mockCases.find(c => c.id === id);

  const [docs, setDocs] = useState(caseData?.uploadedDocs || []);
  const [viewDoc, setViewDoc] = useState(null);
  const [showRequestInput, setShowRequestInput] = useState(false);
  const [requestText, setRequestText] = useState('');
  const [showRequestedDocs, setShowRequestedDocs] = useState(false);

  const getRequiredDocs = () => {
    let reqs = [];
    if (caseData.service === 'Company Incorporation') {
      reqs = [
        { title: 'PAN Card', matchWords: ['pan'], name: 'PAN Card.pdf', type: 'PDF' },
        { title: 'Aadhaar Card', matchWords: ['aadhar', 'aadhaar'], name: 'Aadhaar Card.pdf', type: 'PDF' },
        { title: 'Passport size photo', matchWords: ['photo'], name: 'Passport Photo.jpg', type: 'IMG' },
        { title: 'Address proof', matchWords: ['address', 'electricity', 'statement', 'bank', 'rental'], name: 'Bank Statement.pdf', type: 'PDF' },
        { title: 'Registered office proof', matchWords: ['office', 'rent', 'lease', 'noc'], name: 'Office Electricity Bill.pdf', type: 'PDF' }
      ];
    } else if (caseData.service === 'ITR Filing') {
      reqs = [
        { title: 'Form 16', matchWords: ['form 16', 'form-16'], name: 'Form_16.pdf', type: 'PDF' },
        { title: 'Bank Statement', matchWords: ['bank', 'statement'], name: 'Bank_Statement.pdf', type: 'PDF' },
        { title: 'Investment Proofs', matchWords: ['invest', '80c', '80d', 'lic', 'ppf'], name: 'Investment_Proofs.pdf', type: 'PDF' }
      ];
    } else if (caseData.service === 'GST Registration') {
      reqs = [
        { title: 'PAN Card', matchWords: ['pan'], name: 'PAN Card.pdf', type: 'PDF' },
        { title: 'Aadhaar Card', matchWords: ['aadhar', 'aadhaar'], name: 'Aadhaar Card.pdf', type: 'PDF' },
        { title: 'Business Address Proof', matchWords: ['address', 'electricity', 'bill', 'rent'], name: 'Address_Proof.pdf', type: 'PDF' },
        { title: 'Bank Account Cancelled Cheque', matchWords: ['bank', 'cheque', 'passbook'], name: 'Cancelled_Cheque.pdf', type: 'PDF' }
      ];
    } else if (caseData.service === 'Audit') {
      reqs = [
        { title: 'Financial Statements', matchWords: ['financial', 'statement', 'pnl', 'balance'], name: 'Financial_Statements.pdf', type: 'PDF' },
        { title: 'Trial Balance', matchWords: ['trial', 'balance'], name: 'Trial_Balance.xlsx', type: 'XLSX' }
      ];
    } else {
      return docs;
    }

    return reqs.map((req, idx) => {
      const existing = docs.find(d => req.matchWords.some(mw => d.name.toLowerCase().includes(mw)));
      if (existing) return existing;
      
      return {
        id: `missing-${idx}`,
        name: req.title,
        type: req.type,
        status: 'MISSING',
        isMissing: true
      };
    });
  };

  const displayDocs = getRequiredDocs();

  const handleAction = (docId, act) => {
    const updatedDocs = docs.map(d => d.id === docId ? { ...d, status: act } : d);
    setDocs(updatedDocs);
    // Persist to global mock state
    updateCase(id, { uploadedDocs: updatedDocs });

    // Workflow Check: If all are approved, we transition to VERIFIED.
    const allApproved = updatedDocs.every(d => !d.isMissing && d.status === 'APPROVED');
    if (allApproved && caseData.status !== 'VERIFIED') {
      updateCase(id, { status: 'VERIFIED' });
      // Minor UX, navigate back or show a toast
    }
  };

  const handleRequestMissingDoc = (doc) => {
    const requestedDoc = { ...doc, id: `req-${Date.now()}`, status: 'REQUESTED', isMissing: true };
    const updatedDocs = [...docs, requestedDoc];
    setDocs(updatedDocs);
    updateCase(id, { uploadedDocs: updatedDocs });
  };

  const handleRequestMore = () => {
    if (!requestText.trim()) return;
    
    const newReqs = [...(caseData.missingRequests || []), { date: new Date().toISOString(), text: requestText }];
    updateCase(id, { status: 'DOCUMENTS_PENDING', missingRequests: newReqs });
    
    // Auto clear input but show the requested section
    setRequestText('');
    setShowRequestInput(false);
    setShowRequestedDocs(true);
  };

  if (!caseData) return null;

  const renderRealisticDocument = (doc, user) => {
    const nameStr = doc.name.toLowerCase();
    
    if (nameStr.includes('aadhar')) {
      return (
        <div style={{ width: '450px', background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.2)', color: '#000', fontFamily: 'sans-serif' }}>
          <div style={{ background: '#FFF1D0', borderBottom: '4px solid #D9381E', padding: '15px', textAlign: 'center', position: 'relative' }}>
             <h3 style={{ margin: 0, fontSize: '16px', color: '#000', letterSpacing: '1px' }}>GOVERNMENT OF INDIA</h3>
          </div>
          <div style={{ display: 'flex', padding: '20px', gap: '20px' }}>
             <div style={{ width: '90px', height: '110px', background: '#eee', border: '1px solid #ccc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={40} color="#aaa" />
             </div>
             <div style={{ flex: 1 }}>
                <p style={{ margin: '0 0 5px 0', fontWeight: 'bold', fontSize: '18px' }}>{user.name}</p>
                <p style={{ margin: '0 0 5px 0', fontSize: '13px' }}>DOB: 05/08/1992</p>
                <p style={{ margin: '0 0 15px 0', fontSize: '13px' }}>Male</p>
             </div>
          </div>
          <div style={{ padding: '15px 20px', borderTop: '1px solid #eee', textAlign: 'center' }}>
             <h2 style={{ letterSpacing: '4px', margin: 0, color: '#000' }}>9876 5432 1098</h2>
          </div>
        </div>
      );
    }
    
    if (nameStr.includes('pan')) {
      return (
        <div style={{ width: '450px', background: 'linear-gradient(to right, #cfdef3, #e0eafc)', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.2)', color: '#000', fontFamily: 'sans-serif', border: '1px solid #999', padding: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #555', paddingBottom: '10px', marginBottom: '15px' }}>
            <h3 style={{ margin: 0, fontSize: '14px', color: '#000' }}>INCOME TAX DEPARTMENT<br/><span style={{fontSize:'10px', fontWeight: 'normal'}}>GOVT. OF INDIA</span></h3>
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
               <div style={{ width: '80px', height: '100px', background: '#fff', border: '1px solid #ccc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={30} color="#aaa" />
               </div>
             </div>
             <div style={{ flex: 1 }}>
                <p style={{ margin: '0 0 2px 0', fontSize: '11px', color: '#555' }}>Name</p>
                <p style={{ margin: '0 0 10px 0', fontWeight: 'bold', fontSize: '15px', textTransform: 'uppercase' }}>{user.name}</p>
                <p style={{ margin: '0 0 2px 0', fontSize: '11px', color: '#555' }}>Father's Name</p>
                <p style={{ margin: '0 0 10px 0', fontWeight: 'bold', fontSize: '15px', textTransform: 'uppercase' }}>RAMESH {user.name.split(' ')[1] || 'KUMAR'}</p>
                <p style={{ margin: '0 0 2px 0', fontSize: '11px', color: '#555' }}>Date of Birth</p>
                <p style={{ margin: '0 0 10px 0', fontWeight: 'bold', fontSize: '15px' }}>05/08/1992</p>
             </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '10px' }}>
             <div>
               <p style={{ margin: '0 0 2px 0', fontSize: '11px', color: '#555' }}>Permanent Account Number</p>
               <h2 style={{ margin: 0, letterSpacing: '2px', color: '#000' }}>ABCDE1234F</h2>
             </div>
             <div style={{ width: '100px', height: '30px', border: '1px dashed #777', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#777' }}>Signature</div>
          </div>
        </div>
      );
    }
    
    // Default Document / Statement
    return (
      <div style={{ background: '#fff', width: '100%', maxWidth: '600px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', borderRadius: '8px', padding: '2rem', color: '#000', fontFamily: 'monospace' }}>
         <h2 style={{ textTransform: 'uppercase', borderBottom: '2px solid #ccc', paddingBottom: '10px', marginBottom: '20px' }}>{doc.name}</h2>
         <p style={{ margin: '5px 0' }}><strong>Client Name:</strong> {user.name}</p>
         <p style={{ margin: '5px 0' }}><strong>Ref ID:</strong> {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
         <p style={{ margin: '5px 0' }}><strong>Date Generated:</strong> {new Date().toLocaleDateString()}</p>
         <br/>
         <div style={{ width: '100%', height: '1px', background: '#eee', marginBottom: '20px' }}></div>
         
         <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
           <thead>
             <tr>
               <th style={{ borderBottom: '1px solid #ccc', padding: '8px' }}>Date</th>
               <th style={{ borderBottom: '1px solid #ccc', padding: '8px' }}>Description</th>
               <th style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'right' }}>Amount</th>
             </tr>
           </thead>
           <tbody>
             <tr>
               <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>01-Apr</td>
               <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>Initial Deposit</td>
               <td style={{ borderBottom: '1px solid #eee', padding: '8px', textAlign: 'right', color: 'green' }}>+50,000</td>
             </tr>
             <tr>
               <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>05-Apr</td>
               <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>Vendor Purchase</td>
               <td style={{ borderBottom: '1px solid #eee', padding: '8px', textAlign: 'right', color: 'red' }}>-15,000</td>
             </tr>
             <tr>
               <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>12-Apr</td>
               <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>Tax Deduction</td>
               <td style={{ borderBottom: '1px solid #eee', padding: '8px', textAlign: 'right', color: 'red' }}>-5,000</td>
             </tr>
           </tbody>
         </table>
         <div style={{ textAlign: 'right', marginTop: '20px', fontSize: '18px' }}>
            <strong>Total Balance: <span style={{ color: 'green' }}>30,000 INR</span></strong>
         </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#050110', color: '#fff' }}>
      <Navbar />
      
      <main style={{ paddingTop: '140px', paddingBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
          
          <button 
            onClick={() => navigate(`/dashboard/ca/case/${id}`)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '2rem', fontSize: '0.95rem' }}
          >
            <ArrowLeft size={18} /> Back to Case Actions
          </button>

          <header style={{ marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Document <span className="gradient-text">Verification</span></h1>
            <p style={{ color: 'var(--text-muted)' }}>Review client-uploaded documents for {caseData.name}</p>
          </header>

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {displayDocs.length === 0 ? (
              <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                No documents currently tracked.
              </div>
            ) : (
              displayDocs.map((doc) => (
                <div key={doc.id} className="glass-panel" style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: doc.isMissing ? '1px dashed rgba(255,255,255,0.2)' : '1px solid var(--glass-border)', opacity: doc.isMissing ? 0.7 : 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ width: '50px', height: '50px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FileText color={doc.isMissing ? '#888' : doc.type === 'PDF' ? '#ef4444' : '#3b82f6'} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{doc.name}</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Type: {doc.type} • Status: <strong style={{ color: doc.status === 'APPROVED' ? '#10b981' : doc.status === 'REJECTED' ? '#ef4444' : doc.status === 'MISSING' ? '#888' : '#f59e0b'}}>{doc.status.replace('_', ' ')}</strong></p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    {doc.isMissing ? (
                      doc.status === 'REQUESTED' ? (
                        <span style={{ fontSize: '0.8rem', background: 'rgba(245,158,11,0.1)', padding: '6px 12px', borderRadius: '6px', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.3)' }}>
                          Waiting for client
                        </span>
                      ) : (
                        <button onClick={() => handleRequestMissingDoc(doc)} className="btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem', borderColor: '#3b82f6', color: '#3b82f6' }}>
                          Request Document
                        </button>
                      )
                    ) : (
                      <>
                        <button onClick={() => setViewDoc(doc)} title="View Document" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', color: '#3b82f6', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Eye size={18} />
                        </button>
                        <button title="Download" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Download size={18} />
                        </button>
                        {doc.status !== 'APPROVED' && (
                           <button onClick={() => handleAction(doc.id, 'APPROVED')} title="Approve" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: '#10b981', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                             <CheckCircle size={18} />
                           </button>
                        )}
                        {doc.status !== 'REJECTED' && (
                           <button onClick={() => handleAction(doc.id, 'REJECTED')} title="Reject" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                             <XCircle size={18} />
                           </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {docs.length > 0 && (
            <div style={{ marginTop: '3rem' }}>
              {!showRequestInput ? (
                <div style={{ textAlign: 'right' }}>
                  <button onClick={() => setShowRequestInput(true)} className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MessageSquare size={18} /> Request Missing Documents
                  </button>
                </div>
              ) : (
                <div className="glass-panel" style={{ padding: '2rem', border: '1px solid #ef4444' }}>
                  <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444' }}>
                    <MessageSquare size={20} /> Specify Missing Documents
                  </h4>
                  <textarea 
                    rows="3" 
                    placeholder="E.g. Bank statement for HDFC is illegible. Please re-upload the original PDF."
                    value={requestText}
                    onChange={(e) => setRequestText(e.target.value)}
                    style={{ width: '100%', padding: '15px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: '#fff', outline: 'none', marginBottom: '1rem', resize: 'none' }}
                  ></textarea>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button onClick={() => setShowRequestInput(false)} className="btn-outline" style={{ padding: '10px 20px' }}>Cancel</button>
                    <button onClick={handleRequestMore} className="btn-primary" style={{ background: '#ef4444' }}>Send Request <Send size={16} /></button>
                  </div>
                </div>
              )}
            </div>
          )}

          {caseData?.missingRequests?.length > 0 && (
            <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Client Document Requests</h3>
                 <button 
                    onClick={() => setShowRequestedDocs(!showRequestedDocs)} 
                    className="btn-outline" 
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderColor: '#f59e0b', color: '#f59e0b', padding: '8px 16px' }}
                 >
                     <MessageSquare size={18} /> {showRequestedDocs ? 'Hide Requested Documents' : `View Requested Documents (${caseData.missingRequests.length})`}
                 </button>
              </div>
              
              {showRequestedDocs && (
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                    {caseData.missingRequests.map((req, idx) => (
                       <div key={idx} className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #f59e0b', background: 'rgba(245, 158, 11, 0.05)' }}>
                          <p style={{ margin: 0, color: '#f59e0b', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Requested on {new Date(req.date).toLocaleString()}</p>
                          <p style={{ margin: 0, lineHeight: 1.5 }}>{req.text}</p>
                       </div>
                    ))}
                 </div>
              )}
            </div>
          )}

          {/* Document Viewer Modal Mock */}
          {viewDoc && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
              <div className="glass-panel" style={{ maxWidth: '800px', width: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                 <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><FileText /> {viewDoc.name}</h3>
                    <XCircle onClick={() => setViewDoc(null)} style={{ cursor: 'pointer', color: 'var(--text-muted)' }} />
                 </div>
                 <div style={{ padding: '4rem', background: '#e5e7eb', height: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Mock generic viewer */}
                    {/* Render highly realistic UI based on doc type */}
                    <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                       {renderRealisticDocument(viewDoc, caseData)}
                    </div>
                 </div>
                 <div style={{ padding: '1.5rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '1rem', justifyContent: 'flex-end', background: 'rgba(255,255,255,0.02)' }}>
                    <button onClick={() => setViewDoc(null)} className="btn-outline">Close View</button>
                 </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default DocumentVerification;
