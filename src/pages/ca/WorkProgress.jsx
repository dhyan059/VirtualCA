import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, UploadCloud, CheckCircle, Activity, Lock, X, Mail, MessageSquare, Globe } from 'lucide-react';
import Navbar from '../../components/Navbar';
import CompanyRegistrationWorkflow from '../../components/CompanyRegistrationWorkflow';
import { mockCases, updateCase } from '../../data/mockData';

const WorkProgress = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const caseData = mockCases.find(c => c.id === id);

  const [steps, setSteps] = useState(caseData?.workProgress?.length ? caseData.workProgress : [
    { step: 'Collect all documents (PAN, Aadhaar, photos, address proof, office proof)', status: 'PENDING', description: 'All required documents collected and verified' },
    { step: 'Get DSC + DIN for all directors', status: 'PENDING', description: 'Digital Signature Certificates and Director Identification Numbers obtained' },
    { step: 'Register on MCA portal & set up account', status: 'PENDING', description: 'MCA (Ministry of Corporate Affairs) account created and configured' },
    { step: 'Reserve company name via RUN form', status: 'PENDING', description: 'Company name reserved with ROC' },
    { step: 'Draft MoA & AoA with digital signatures', status: 'PENDING', description: 'Memorandum of Association and Articles of Association drafted and digitally signed' },
    { step: 'Fill & upload SPICe+ form with all documents', status: 'PENDING', description: 'SPICe+ form being filled and documents uploaded to MCA portal' },
    { step: 'ROC approval → Receive Certificate of Incorporation', status: 'PENDING', description: 'Awaiting ROC final approval and CoI issuance' }
  ]);

  const updateStepStatus = (idx, newStatus) => {
    const updated = [...steps];
    updated[idx].status = newStatus;
    setSteps(updated);
    updateCase(id, { workProgress: updated });
    
    // Check if all steps are completed and update case status
    const allCompleted = updated.every(step => step.status === 'COMPLETED');
    if (allCompleted) {
      updateCase(id, { status: 'COMPLETED' });
      alert('🎉 Congratulations! All registration steps completed successfully. Company incorporation is now complete.');
    }
  };

  const beginExecution = () => {
    updateCase(id, { status: 'IN_PROGRESS' });
    navigate(`/dashboard/ca/case/${id}`);
  };

  const [showShareModal, setShowShareModal] = useState(false);

  const handleShareClick = () => {
    // Ensure early milestones are marked completed
    if (steps.length >= 2 && (steps[0].status !== 'COMPLETED' || steps[1].status !== 'COMPLETED')) {
      alert("Please ensure all preparatory work (like Data Entry and Draft Preparation) are marked as COMPLETED before sharing the draft.");
      return;
    }
    setShowShareModal(true);
  };

  const confirmShareDraft = (method) => {
    if (method === 'email') {
      const subject = encodeURIComponent(`Draft Review: ${caseData.service}`);
      const body = encodeURIComponent(`Hi ${caseData.name},\n\nThe draft for your ${caseData.service} is ready for review.\nPlease let us know if you have any changes.\n\nRegards`);
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${caseData.email}&su=${subject}&body=${body}`, '_blank');
    } else if (method === 'whatsapp') {
      const text = encodeURIComponent(`Hi ${caseData.name}, the draft for your ${caseData.service} is ready for review.`);
      window.open(`https://wa.me/${caseData.phone}?text=${text}`, '_blank');
    }
    
    console.log(`Sharing draft via ${method}...`);
    updateCase(id, { status: 'CLIENT_APPROVAL' });
    const updated = [...steps];
    if (updated[2]) updated[2].status = 'COMPLETED';
    setSteps(updated);
    updateCase(id, { workProgress: updated });
    setShowShareModal(false);
    navigate(`/dashboard/ca/case/${id}`);
  };

  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submissionDetails, setSubmissionDetails] = useState({ portalName: '', checkLink: '', arn: '' });

  const handleSubmitClick = () => {
    if (steps.length >= 3 && steps[2].status !== 'COMPLETED') {
      alert("You must complete the Draft Sharing step and get client approval before final filing.");
      return;
    }
    setShowSubmitModal(true);
  };

  const confirmSubmitFinalFiling = () => {
    if (!submissionDetails.portalName || !submissionDetails.checkLink) {
      alert("Please provide Portal Name and Checking Link.");
      return;
    }
    updateCase(id, { status: 'SUBMITTED', submissionDetails });
    const updated = [...steps];
    if (updated[3]) updated[3].status = 'COMPLETED';
    setSteps(updated);
    updateCase(id, { workProgress: updated });
    setShowSubmitModal(false);
    navigate(`/dashboard/ca/case/${id}`);
  };

  if (!caseData) return null;

  const canStartWork = caseData.status === 'PAYMENT_DONE';
  const isExecuting = ['IN_PROGRESS', 'CLIENT_APPROVAL', 'SUBMITTED', 'COMPLETED'].includes(caseData.status);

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

          {/* Header - Simplified */}
          <header style={{ marginBottom: '3rem' }}>
             <div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Company Registration <span className="gradient-text">Progress Tracker</span></h1>
                <p style={{ color: 'var(--text-muted)' }}>7-Step Sequential Workflow for {caseData.name}</p>
             </div>
          </header>

          <div className="glass-panel" style={{ padding: '3rem' }}>
             <h3 style={{ fontSize: '1.2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity size={20} color="var(--primary)" /> 
                Company Registration Workflow - 7 Steps
             </h3>

             {/* Company Registration Workflow - 7 Step Sequential Process */}
             <CompanyRegistrationWorkflow 
               workProgress={steps} 
               onStepStatusChange={updateStepStatus}
               caseId={id}
             />
          </div>

        </div>
      </main>

      {/* Submit Final Filing Modal */}
      {showSubmitModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, backdropFilter: 'blur(5px)' }}>
          <div className="glass-panel" style={{ width: '450px', padding: '2rem', position: 'relative' }}>
            <button onClick={() => setShowSubmitModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}>
               <X size={20} />
            </button>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Final Filing Details</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Provide submission details so the client can track their application.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Portal Name <span style={{ color: '#ef4444' }}>*</span></label>
                <input 
                  type="text" 
                  value={submissionDetails.portalName}
                  onChange={(e) => setSubmissionDetails({...submissionDetails, portalName: e.target.value})}
                  placeholder="e.g. Income Tax Portal, MCA Portal"
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', borderRadius: '8px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Check / Track Link <span style={{ color: '#ef4444' }}>*</span></label>
                <input 
                  type="text" 
                  value={submissionDetails.checkLink}
                  onChange={(e) => setSubmissionDetails({...submissionDetails, checkLink: e.target.value})}
                  placeholder="e.g. https://eportal.incometax.gov.in"
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', borderRadius: '8px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Acknowledgment Number (ARN) (Optional)</label>
                <input 
                  type="text" 
                  value={submissionDetails.arn}
                  onChange={(e) => setSubmissionDetails({...submissionDetails, arn: e.target.value})}
                  placeholder="e.g. AA123456789"
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', borderRadius: '8px' }}
                />
              </div>
              <button 
                onClick={confirmSubmitFinalFiling} 
                className="btn-primary" 
                style={{ marginTop: '1rem', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
              >
                Confirm Submission <CheckCircle size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Draft Modal */}
      {showShareModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, backdropFilter: 'blur(5px)' }}>
          <div className="glass-panel" style={{ width: '400px', padding: '2rem', position: 'relative' }}>
            <button onClick={() => setShowShareModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}>
               <X size={20} />
            </button>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Share Draft with Client</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Select how you want to notify the client about this draft for their approval.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button onClick={() => confirmShareDraft('email')} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', padding: '12px', justifyContent: 'center' }}>
                 <Mail size={18} /> Send via Email
              </button>
              <button onClick={() => confirmShareDraft('whatsapp')} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', padding: '12px', justifyContent: 'center', background: '#25D366', color: '#fff', borderColor: '#25D366' }}>
                 <MessageSquare size={18} /> Send via WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkProgress;
