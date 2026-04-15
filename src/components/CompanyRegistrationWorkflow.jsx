import React from 'react';
import {
  CheckCircle2, Circle, ClipboardList, Award, Globe, FileText,
  FileCheck, Trophy, ChevronDown, ChevronUp
} from 'lucide-react';

const CompanyRegistrationWorkflow = ({ workProgress, onStepStatusChange }) => {
  const [expandedStep, setExpandedStep] = React.useState(null);

  const stepIcons = [
    <ClipboardList size={24} />,      // Step 1: Documents
    <Award size={24} />,              // Step 2: DSC + DIN
    <Globe size={24} />,              // Step 3: MCA Portal
    <FileText size={24} />,           // Step 4: RUN Form
    <FileCheck size={24} />,          // Step 5: MoA & AoA
    <FileText size={24} />,           // Step 6: SPICe+ Form
    <Trophy size={24} />,             // Step 7: CoI
    <FileText size={24} />            // Step 8: Share Documents
  ];

  // Check if a step is locked (previous step not completed)
  const isStepLocked = (stepIndex) => {
    if (stepIndex === 0) return false; // First step is never locked
    const previousStep = workProgress[stepIndex - 1];
    return previousStep && previousStep.status !== 'COMPLETED';
  };

  const getStepColor = (status, isLocked) => {
    if (isLocked) return '#6B7280';
    switch(status) {
      case 'COMPLETED':
        return '#10B981';
      case 'IN_PROGRESS':
        return '#F59E0B';
      case 'PENDING':
        return '#6B7280';
      default:
        return '#6B7280';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'COMPLETED':
        return 'Completed';
      case 'IN_PROGRESS':
        return 'In Progress';
      case 'PENDING':
        return 'Pending';
      default:
        return status;
    }
  };

  const progressPercentage = workProgress ? 
    Math.round((workProgress.filter(s => s.status === 'COMPLETED').length / workProgress.length) * 100) : 0;

  return (
    <div style={{ width: '100%', padding: '2rem 0' }}>
      {/* Progress Bar */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#fff' }}>Company Registration Progress</h3>
          <span style={{ fontSize: '1.2rem', fontWeight: '700', color: '#10B981' }}>{progressPercentage}%</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ height: '100%', background: 'linear-gradient(90deg, #10B981 0%, #06B6D4 100%)', borderRadius: '4px' }}
          />
        </div>
      </div>

      {/* Workflow Steps */}
      <div style={{ display: 'grid', gap: '1.2rem' }}>
        {workProgress && workProgress.map((step, idx) => {
          const isCompleted = step.status === 'COMPLETED';
          const isInProgress = step.status === 'IN_PROGRESS';
          const isExpanded = expandedStep === idx;
          const locked = isStepLocked(idx);

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              style={{
                position: 'relative',
              }}
            >
              {/* Workflow Step Card */}
              <div
                style={{
                  background: locked ? 'rgba(255,255,255,0.01)' : 'rgba(255,255,255,0.03)',
                  border: `1.5px solid ${locked ? 'rgba(255,255,255,0.05)' : isInProgress ? '#F59E0B' : isCompleted ? '#10B981' : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: '12px',
                  padding: '1.5rem',
                  cursor: locked ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                  opacity: locked ? 0.6 : 1
                }}
                onClick={() => !locked && setExpandedStep(isExpanded ? null : idx)}
              >
                {/* Lock Overlay */}
                {locked && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, transparent 100%)',
                      pointerEvents: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      padding: '1.5rem',
                      zIndex: 2
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      color: 'rgba(255,255,255,0.4)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      🔒 Locked until previous step completes
                    </div>
                  </div>
                )}

                {/* Background gradient for in-progress */}
                {isInProgress && !locked && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(90deg, rgba(245,158,11,0.05) 0%, transparent 100%)',
                      pointerEvents: 'none'
                    }}
                  />
                )}

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
                  {/* Step Icon */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '56px',
                      height: '56px',
                      borderRadius: '12px',
                      background: isCompleted 
                        ? 'rgba(16, 185, 129, 0.15)' 
                        : isInProgress 
                        ? 'rgba(245, 158, 11, 0.15)' 
                        : locked
                        ? 'rgba(107, 114, 128, 0.08)'
                        : 'rgba(107, 114, 128, 0.15)',
                      color: getStepColor(step.status, locked),
                      flexShrink: 0
                    }}
                  >
                    {isCompleted ? <CheckCircle2 size={24} /> : stepIcons[idx] || <Circle size={24} />}
                  </div>

                  {/* Step Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                      <div>
                        <h4 style={{ fontSize: '1rem', fontWeight: '600', color: '#fff', marginBottom: '0.5rem', opacity: locked ? 0.6 : 1 }}>
                          {`Step ${idx + 1}: ${step.step}`}
                        </h4>
                        <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.5', opacity: locked ? 0.5 : 1 }}>
                          {step.description || 'No description provided'}
                        </p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexShrink: 0 }}>
                        <span
                          style={{
                            padding: '0.4rem 0.9rem',
                            borderRadius: '6px',
                            fontSize: '0.8rem',
                            fontWeight: '600',
                            background: locked
                              ? 'rgba(107, 114, 128, 0.2)'
                              : isCompleted 
                              ? 'rgba(16, 185, 129, 0.2)' 
                              : isInProgress 
                              ? 'rgba(245, 158, 11, 0.2)' 
                              : 'rgba(107, 114, 128, 0.2)',
                            color: locked ? '#888' : getStepColor(step.status, false),
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {locked ? 'LOCKED' : getStatusLabel(step.status)}
                        </span>
                        {!locked && (isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />)}
                      </div>
                    </div>

                    {/* Expanded Content */}
                    {isExpanded && !locked && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}
                      >
                        <div style={{ display: 'grid', gap: '0.8rem' }}>
                          <div>
                            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.3rem', fontWeight: '500' }}>
                              Details:
                            </p>
                            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.6' }}>
                              {step.description}
                            </p>
                          </div>

                          {/* Status Change Buttons (CA Dashboard Only) */}
                          {onStepStatusChange && (
                            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.8rem' }}>
                              {step.status !== 'COMPLETED' && (
                                <button
                                  onClick={() => {
                                    // Dummy action simulation
                                    const stepActions = {
                                      0: () => alert('✅ Documents collected successfully! All required documents (PAN, Aadhaar, photos, address proof, office proof) have been verified and stored.'),
                                      1: () => alert('✅ DSC + DIN obtained! Digital Signature Certificates and Director Identification Numbers have been issued for all directors.'),
                                      2: () => alert('✅ MCA Portal registered! Account has been created and configured on the Ministry of Corporate Affairs portal.'),
                                      3: () => alert('✅ Company name reserved! RUN form submitted and name "Tech Solutions Pvt Ltd" has been approved by ROC.'),
                                      4: () => alert('✅ MoA & AoA drafted! Memorandum of Association and Articles of Association have been prepared and digitally signed.'),
                                      5: () => alert('✅ SPICe+ form submitted! All documents uploaded and SPICe+ form has been filed with MCA portal.'),
                                      6: () => alert('✅ Certificate of Incorporation received! Company registration completed successfully. CIN: U72900MH2024PTC123456'),
                                      7: () => alert('✅ Final documents shared with client! All completion documents, Certificate of Incorporation, and registration details have been shared via email and WhatsApp.')
                                    };
                                    if (stepActions[idx]) stepActions[idx]();
                                    onStepStatusChange(idx, 'COMPLETED');
                                  }}
                                  style={{
                                    padding: '0.5rem 1rem',
                                    background: 'rgba(16, 185, 129, 0.2)',
                                    border: '1px solid rgba(16, 185, 129, 0.5)',
                                    color: '#10B981',
                                    borderRadius: '6px',
                                    fontSize: '0.85rem',
                                    fontWeight: '500',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                  }}
                                  onMouseOver={(e) => e.target.style.background = 'rgba(16, 185, 129, 0.3)'}
                                  onMouseOut={(e) => e.target.style.background = 'rgba(16, 185, 129, 0.2)'}
                                >
                                  Mark Completed
                                </button>
                              )}
                              {step.status !== 'IN_PROGRESS' && step.status !== 'COMPLETED' && (
                                <button
                                  onClick={() => {
                                    // Dummy action simulation for starting
                                    const startActions = {
                                      0: () => alert('🚀 Starting document collection process... Gathering all required documents from client.'),
                                      1: () => alert('🚀 Initiating DSC + DIN application... Contacting certification authorities for digital signatures.'),
                                      2: () => alert('🚀 Setting up MCA portal account... Creating login credentials and configuring profile.'),
                                      3: () => alert('🚀 Preparing RUN form submission... Checking name availability and preparing application.'),
                                      4: () => alert('🚀 Starting MoA & AoA drafting... Preparing company constitution documents.'),
                                      5: () => alert('🚀 Beginning SPICe+ form filling... Compiling all required information for incorporation.'),
                                      6: () => alert('🚀 Awaiting ROC approval... Monitoring application status for final certificate.'),
                                      7: () => alert('🚀 Starting document share process... Preparing final documents, Certificate of Incorporation, and sending via email and WhatsApp.')
                                    };
                                    if (startActions[idx]) startActions[idx]();
                                    onStepStatusChange(idx, 'IN_PROGRESS');
                                  }}
                                  style={{
                                    padding: '0.5rem 1rem',
                                    background: 'rgba(245, 158, 11, 0.2)',
                                    border: '1px solid rgba(245, 158, 11, 0.5)',
                                    color: '#F59E0B',
                                    borderRadius: '6px',
                                    fontSize: '0.85rem',
                                    fontWeight: '500',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                  }}
                                  onMouseOver={(e) => e.target.style.background = 'rgba(245, 158, 11, 0.3)'}
                                  onMouseOut={(e) => e.target.style.background = 'rgba(245, 158, 11, 0.2)'}
                                >
                                  Start
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>

              {/* Connector Line */}
              {idx < workProgress.length - 1 && (
                <div
                  style={{
                    position: 'absolute',
                    left: '28px',
                    top: '100%',
                    width: '0px',
                    height: '12px',
                    borderLeft: `2px solid rgba(255,255,255,0.1)`
                  }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Completion Message */}
      {progressPercentage === 100 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '12px',
            textAlign: 'center',
            color: '#10B981'
          }}
        >
          <p style={{ fontSize: '1rem', fontWeight: '600' }}>
            ✓ All steps completed! Certificate of Incorporation received.
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default CompanyRegistrationWorkflow;
