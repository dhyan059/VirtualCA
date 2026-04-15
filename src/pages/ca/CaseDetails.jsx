import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, FileText, CheckCircle, Clock, Building, Mail, Phone, ExternalLink, Lock, FilePlus, MessageSquare, IndianRupee, Activity, X, ChevronDown, ChevronUp, Copy, ExternalLink as ExternalLinkIcon } from 'lucide-react';
import Navbar from '../../components/Navbar';
import CompanyRegistrationWorkflow from '../../components/CompanyRegistrationWorkflow';
import { mockCases, updateCase } from '../../data/mockData';

const CaseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showContactModal, setShowContactModal] = useState(false);
  const [showDraftShareModal, setShowDraftShareModal] = useState(false);
  const [uploadedDraftFilename, setUploadedDraftFilename] = useState(null);
  const [expandedUnifiedStep, setExpandedUnifiedStep] = useState(0);
  const [showStep8ShareModal, setShowStep8ShareModal] = useState(false);
  const [step8Files, setStep8Files] = useState([]);
  const [step8ShareMethod, setStep8ShareMethod] = useState('both');

  // Local state to track which step is checked off in the new workflow
  const [workflowStatus, setWorkflowStatus] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(`workflow_${id}`)) || {};
    } catch {
      return {};
    }
  });

  const handleStepStatusChange = (idx, newStatus) => {
    const updated = { ...workflowStatus, [idx]: newStatus };
    setWorkflowStatus(updated);
    localStorage.setItem(`workflow_${id}`, JSON.stringify(updated));
  };

  // In a real app we'd fetch this from a DB.
  const caseData = mockCases.find(c => c.id === id);

  if (!caseData) {
    return (
      <div style={{ minHeight: '100vh', background: '#050110', color: '#fff' }}>
        <Navbar />
        <div style={{ paddingTop: '150px', textAlign: 'center' }}>Case not found</div>
      </div>
    );
  }

  // Generate persistent dummy data for this case to help CA copy-paste on portals
  const dummyClientData = {
    pan: 'ABCDE' + id.padStart(4, '0') + 'F',
    aadhaar: '1234 5678 ' + id.padStart(4, '0'),
    dob: '15/08/1988',
    address: '123 Startup Blvd, Sector 62, Noida, UP 201309',
    
    // Company Incorporation Specific
    proposedName1: `${caseData.name.split(' ')[0]} Technologies Pvt Ltd`,
    proposedName2: `${caseData.name.split(' ')[0]} Innovations Pvt Ltd`,
    din: '08' + id.padStart(6, '0'),
    
    // ITR Specific
    assessmentYear: '2024-25',
    financialYear: '2023-24',
    totalIncome: '₹ 15,50,000',
    taxPayable: '₹ 1,25,000',
    
    // GST Specific
    gstin: '27' + 'ABCDE' + id.padStart(4, '0') + 'F' + '1Z5',
    arn: 'AA270424' + id.padStart(6, '0'),
    tradeName: `${caseData.name.split(' ')[0]} Enterprises`,

    // Audit Specific
    companyCin: 'U72900MH2023PTC' + id.padStart(6, '0'),
    auditPeriod: 'FY 2023-24'
  };

  const getRequiredDocs = () => {
    let reqs = [];
    if (caseData.service === 'Company Incorporation') {
      reqs = [
        { title: 'PAN Card (mandatory for all directors)', matchWords: ['pan'], name: 'PAN Card.pdf', desc: 'Required for every director and subscriber. This is the primary identity document for MCA registration.' },
        { title: 'Aadhaar Card', matchWords: ['aadhar', 'aadhaar'], name: 'Aadhaar Card.pdf', desc: 'Identity + address proof in one. Ensure name matches PAN exactly.' },
        { title: 'Passport size photo', matchWords: ['photo'], name: 'Passport Photo.jpg', desc: 'Recent photo on white background for each director and shareholder.' },
        { title: 'Address proof', matchWords: ['address', 'electricity', 'statement', 'bank', 'rental'], name: 'Bank Statement.pdf', desc: 'Latest bank statement, electricity bill, or telephone bill — not older than 2 months.' },
        { title: 'Registered office proof', matchWords: ['office', 'rent', 'lease', 'noc'], name: 'Office Electricity Bill.pdf', desc: 'Electricity bill of office. If rented, attach rent agreement + NOC (No Objection Certificate) from the owner.' }
      ];
    } else if (caseData.service === 'ITR Filing') {
      reqs = [
        { title: 'Form 16', matchWords: ['form 16', 'form-16'], name: 'Form_16.pdf', desc: 'TDS certificate issued by your employer.' },
        { title: 'Bank Statement', matchWords: ['bank', 'statement'], name: 'Bank_Statement.pdf', desc: 'Account statement for FY 2023-24.' },
        { title: 'Investment Proofs (80C, 80D)', matchWords: ['invest', '80c', '80d', 'lic', 'ppf'], name: 'Investment_Proofs.pdf', desc: 'Receipts for LIC, PPF, Mediclaim, etc.' }
      ];
    } else if (caseData.service === 'GST Registration') {
      reqs = [
        { title: 'PAN Card', matchWords: ['pan'], name: 'PAN Card.pdf', desc: 'Primary ID for GST Registration.' },
        { title: 'Aadhaar Card', matchWords: ['aadhar', 'aadhaar'], name: 'Aadhaar Card.pdf', desc: 'For Aadhaar Authentication process.' },
        { title: 'Business Address Proof', matchWords: ['address', 'electricity', 'bill', 'rent'], name: 'Address_Proof.pdf', desc: 'Electricity bill/Rent agreement of the primary business premise.' },
        { title: 'Bank Account Cancelled Cheque', matchWords: ['bank', 'cheque', 'passbook'], name: 'Cancelled_Cheque.pdf', desc: 'For bank account validation.' }
      ];
    } else if (caseData.service === 'Audit') {
      reqs = [
        { title: 'Financial Statements', matchWords: ['financial', 'statement', 'pnl', 'balance'], name: 'Financial_Statements.pdf', desc: 'Draft Profit & Loss and Balance Sheet.' },
        { title: 'Trial Balance', matchWords: ['trial', 'balance'], name: 'Trial_Balance.xlsx', desc: 'Excel export from Tally/Zoho.' },
        { title: 'Ledger Audit Details', matchWords: ['ledger', 'books'], name: 'Ledgers.zip', desc: 'Supporting documentation and general ledger.' }
      ];
    } else {
      return (caseData.uploadedDocs || []).map(d => ({ ...d, title: d.name, desc: 'Client uploaded document.', status: d.status || 'PENDING_REVIEW' }));
    }

    return reqs.map((req, idx) => {
      const existing = (caseData.uploadedDocs || []).find(d => req.matchWords.some(mw => d.name.toLowerCase().includes(mw)));
      return {
        id: existing ? existing.id : `mock-doc-${idx}`,
        name: existing ? existing.name : req.name,
        status: existing ? existing.status : 'PENDING_REVIEW', 
        title: req.title,
        desc: req.desc,
        original: existing || null
      };
    });
  };

  const dynamicDocs = getRequiredDocs();

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Could add a small toast notification here
  };

  // UI Component for CA Data Vault
  const CADataVault = ({ title, fields, portalLink, portalName, documents }) => (
    <div style={{ marginTop: '1.5rem', padding: '1.25rem', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h5 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '700', color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FilePlus size={16} /> CA Execution Box: Client Data Vault
        </h5>
        {portalLink && (
          <a href={portalLink} target="_blank" rel="noopener noreferrer" style={{ padding: '6px 12px', background: '#3b82f6', color: '#fff', borderRadius: '6px', fontSize: '0.8rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: '600' }}>
            Open {portalName} <ExternalLinkIcon size={12} />
          </a>
        )}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
        {fields.map((field, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.2)', padding: '8px 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>{field.label}</div>
              <div style={{ fontSize: '0.9rem', color: '#fff', fontWeight: '600' }}>{field.value}</div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); copyToClipboard(field.value); }} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer', padding: '4px' }} title="Copy">
              <Copy size={14} />
            </button>
          </div>
        ))}
      </div>
      {documents && documents.length > 0 && (
        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(59, 130, 246, 0.2)' }}>
          <div style={{ fontSize: '0.75rem', color: '#3b82f6', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Attached Documents for Execution</div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {documents.map((doc, i) => (
              <button key={i} onClick={(e) => { e.stopPropagation(); alert(`Downloading ${doc.name}...`); }} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '6px 12px', background: 'rgba(59, 130, 246, 0.1)', color: '#fff', borderRadius: '6px', border: '1px solid rgba(59, 130, 246, 0.3)', fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)'} onMouseOut={(e) => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'}>
                <FileText size={14} /> {doc.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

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

  const theme = statusThemes[caseData.status] || { color: '#888', label: caseData.status };

  const actions = [
    {
      title: 'Contact Client',
      desc: 'Send an email or message to the client for general queries.',
      icon: <MessageSquare size={24} />,
      onClick: () => setShowContactModal(true),
      status: 'AVAILABLE'
    },
    {
      title: 'Verify & Request Documents',
      desc: 'Review, approve, or ask the client for missing files.',
      icon: <FileText size={24} />,
      link: `/dashboard/ca/case/${id}/verify-documents`,
      status: caseData.docsStatus
    },
    {
      title: 'Send Quotation',
      desc: 'Create, send, or review service quotations and fees.',
      icon: <Building size={24} />,
      link: `/dashboard/ca/case/${id}/quotation`,
      status: caseData.quotation ? caseData.quotation.status : 'PENDING'
    },
    {
      title: 'Work Progress Tracker',
      desc: 'Manage internal checklist, tax filings, and completion.',
      icon: <CheckCircle size={24} />,
      link: `/dashboard/ca/case/${id}/work-progress`,
      status: caseData.status === 'QUOTATION_SENT' ? 'WAITING ON PAYMENT' : caseData.status,
      isLocked: !['PAYMENT_DONE', 'IN_PROGRESS', 'CLIENT_APPROVAL', 'SUBMITTED', 'COMPLETED'].includes(caseData.status)
    }
  ];

  
  const getWorkflowSteps = () => {
    const finalHandoverStep = {
      title: 'Final Handover & Share Work',
      subtitle: 'Share total draft work and finalized packages with the client',
      tag: 'Wrap-up step',
      items: [
        { title: 'Review Total Draft Work', desc: 'Ensure all drafted details are intact before final submission or handover.' },
        { title: 'Package Documents', desc: 'Securely package the final deliverables and master documents required for the client.' },
        { 
          title: 'Share Dashboard Update', 
          desc: 'Upload the final or total draft work to the client. This will sync right into their portal overview.',
          action: { 
            label: 'Share Total Draft Work to Client', 
            onClick: () => setShowDraftShareModal(true), 
            icon: <FilePlus size={16} /> 
          } 
        }
      ]
    };

    if (caseData.service === 'ITR Filing') {
      return [
        {
          title: 'Initial Contact & Quotation', subtitle: 'Communicate with client and align on pricing', tag: 'Initial Step',
          items: [
            { title: 'Contact Client', desc: 'Gather initial income details.', action: { label: 'Contact Client', onClick: () => setShowContactModal(true), icon: <MessageSquare size={16} /> } },
            { title: 'Send Quotation', desc: 'Send professional fee estimation.', action: { label: 'Go to Quotation', link: `/dashboard/ca/case/${id}/quotation`, icon: <Building size={16} /> } }
          ]
        },
        {
          title: 'Collect required documents', subtitle: 'Form 16, 26AS, AIS, and Bank Statements', tag: 'Data Collation',
          items: [
            { title: 'Review Uploaded Files', desc: 'Check documents submitted by the client.', action: { label: 'Verify & Request Documents', link: `/dashboard/ca/case/${id}/verify-documents`, icon: <FileText size={16} /> } },
            { title: 'Download 26AS & AIS', desc: 'Fetch tax credit sheets directly from the Income Tax portal.', action: { label: 'Pending Fetch', icon: <Clock size={16} /> } }
          ],
          caVault: {
            portalLink: 'https://eportal.incometax.gov.in/iec/foservices/#/login', portalName: 'IT e-Filing Portal',
            fields: [{ label: 'PAN', value: dummyClientData.pan }, { label: 'Assessment Year', value: dummyClientData.assessmentYear }],
            documents: dynamicDocs
          }
        },
        {
          title: 'Draft Tax Computation', subtitle: 'Calculate Total Income and Tax Liability', tag: 'Computation',
          items: [
            { title: 'Salary & Deductions', desc: 'Input all Chapter VI-A deductions and calculate net taxable salary.' },
            { title: 'Capital Gains & Other Info', desc: 'Map stock broker statements or property sales if applicable.' }
          ],
          caVault: {
            portalLink: null, portalName: 'Tally/Tax Software',
            fields: [{ label: 'Total Income', value: dummyClientData.totalIncome }, { label: 'Tax Payable', value: dummyClientData.taxPayable }],
            documents: []
          }
        },
        finalHandoverStep
      ];
    }

    if (caseData.service === 'GST Registration') {
      return [
        {
          title: 'Initial Contact & Quotation', subtitle: 'Communicate with client and align on pricing', tag: 'Initial Step',
          items: [
            { title: 'Contact Client', desc: 'Gather business operational logic.', action: { label: 'Contact Client', onClick: () => setShowContactModal(true), icon: <MessageSquare size={16} /> } },
            { title: 'Send Quotation', desc: 'Send professional fee estimation.', action: { label: 'Go to Quotation', link: `/dashboard/ca/case/${id}/quotation`, icon: <Building size={16} /> } }
          ]
        },
        {
          title: 'Collect required documents', subtitle: 'PAN, Aadhaar, Business Address Auth', tag: 'KYC Phase',
          items: [
            { title: 'Review Uploaded Files', desc: 'Check files submitted by the client.', action: { label: 'Verify & Request Documents', link: `/dashboard/ca/case/${id}/verify-documents`, icon: <FileText size={16} /> } }
          ]
        },
        {
          title: 'File REG-01 (Part A & B)', subtitle: 'Primary Business Registration Application', tag: 'Portal Submission',
          items: [
            { title: 'File Part A', desc: 'Verify Mobile and Email to generate TRN (Temporary Reference Number).' },
            { title: 'File Part B', desc: 'Submit business details, promoters, and attach proofs.' }
          ],
          caVault: {
            portalLink: 'https://services.gst.gov.in/services/login', portalName: 'GST Portal',
            fields: [{ label: 'Trade Name', value: dummyClientData.tradeName }, { label: 'Promoter PAN', value: dummyClientData.pan }],
            documents: dynamicDocs
          }
        },
        {
          title: 'ARN Generation & Verification', subtitle: 'Track Application Reference Number', tag: 'Aadhaar Auth',
          items: [
            { title: 'Aadhaar Authentication', desc: 'Ensure client completes the Aadhaar e-KYC hyperlink.' },
            { title: 'Track ARN Status', desc: 'Wait 3-7 days for state approval or queries.' }
          ],
          caVault: {
            portalLink: 'https://services.gst.gov.in/services/arnstatus', portalName: 'Track ARN',
            fields: [{ label: 'ARN Number', value: dummyClientData.arn }],
            documents: []
          }
        },
        finalHandoverStep
      ];
    }
    
    if (caseData.service === 'Audit') {
      return [
        {
          title: 'Initial Contact & Quotation', subtitle: 'Communicate with client', tag: 'Initial Step',
          items: [
            { title: 'Send Quotation', desc: 'Send professional fee estimation.', action: { label: 'Go to Quotation', link: `/dashboard/ca/case/${id}/quotation`, icon: <Building size={16} /> } }
          ]
        },
        {
          title: 'Collect Ledgers & Trial Balance', subtitle: 'Get financial exports for audit period', tag: 'Data Collation',
          items: [
            { title: 'Review Accounts', desc: 'Verify trial balance matches client bank statements.' },
            { title: 'Review Ledgers', desc: 'Scan ledgers for high value transactions and compliance issues.' }
          ],
          caVault: {
            portalLink: null, portalName: '',
            fields: [{ label: 'CIN', value: dummyClientData.companyCin }, { label: 'Audit Period', value: dummyClientData.auditPeriod }],
            documents: dynamicDocs
          }
        },
        {
          title: 'Generate Audit Report', subtitle: 'Draft Independent Auditors Report', tag: 'Reporting Phase',
          items: [
            { title: 'Vouching & Verification', desc: 'Check invoices against ledger entries.' },
            { title: 'Sign Audit Report', desc: 'Digitally sign the final balanced sheet.' }
          ]
        },
        finalHandoverStep
      ];
    }

    // Default: Company Incorporation
    return [
      {
        title: 'Collect all documents (PAN, Aadhaar, photos, address proof, office proof)', subtitle: 'Gather all documents before touching the portal', tag: 'Starting point',
        items: [
          { title: 'Review Uploaded Files', desc: 'Check documents submitted by the client on their dashboard or request missing ones.', action: { label: 'Verify & Request Documents', link: `/dashboard/ca/case/${id}/verify-documents`, icon: <FileText size={16} /> } },
          { title: 'PAN Card (mandatory for all directors)', desc: 'Required for every director and subscriber. This is the primary identity document for MCA registration.' },
          { title: 'Aadhaar Card', desc: 'Identity + address proof in one. Ensure name matches PAN exactly.' },
          { title: 'Passport size photo', desc: 'Recent photo on white background for each director and shareholder.' },
          { title: 'Address proof', desc: 'Latest bank statement, electricity bill, or telephone bill — not older than 2 months.' },
          { title: 'Registered office proof', desc: 'Electricity bill of office. If rented, attach rent agreement + NOC (No Objection Certificate) from the owner.' }
        ]
      },
      {
        title: 'Get DSC + DIN for all directors', subtitle: 'Digital Signature Certificate + Director Identification Number', tag: 'Before portal login',
        items: [
          { title: 'Apply for DSC', desc: 'A Class 3 Digital Signature Certificate is mandatory for all directors and subscribers.' },
          { title: 'Apply for DIN (DIR-3)', desc: "If the directors don't have a DIN, apply for it. Note: Up to 3 DINs can be filed directly within the SPICe+ form." }
        ],
        caVault: {
          portalLink: 'https://www.emudhra.com/', portalName: 'eMudhra DSC Portal',
          fields: [{ label: 'Director PAN', value: dummyClientData.pan }, { label: 'Director Aadhaar', value: dummyClientData.aadhaar }],
          documents: dynamicDocs
        }
      },
      {
        title: 'Register on MCA portal & set up account', subtitle: 'Create account on Ministry of Corporate Affairs', tag: 'Portal Setup',
        items: [
          { title: 'Create MCA Account', desc: 'Register as a Business User or Registered User on the MCA portal.' },
          { title: 'Associate DSC', desc: 'Link the obtained Digital Signature Certificates with the respective MCA accounts.' }
        ],
        caVault: {
          portalLink: 'https://www.mca.gov.in/content/mca/global/en/foportal/fologin.html', portalName: 'MCA Login',
          fields: [{ label: 'Director PAN', value: dummyClientData.pan }],
          documents: []
        }
      },
      {
        title: 'Reserve company name via RUN form', subtitle: 'Reserve Unique Name via MCA', tag: 'Recommended',
        items: [
          { title: 'Check name availability', desc: "Check if the name exists. Ensure it doesn't infringe on existing trademarks." },
          { title: 'Submit RUN Part-A', desc: 'Submit up to 2 proposed names. Cost is ₹1,000. Wait for CRC approval (1-2 days).' }
        ],
        caVault: {
          portalLink: 'https://www.mca.gov.in/content/mca/global/en/foportal/fologin.html', portalName: 'MCA Login',
          fields: [{ label: 'Proposed Name 1', value: dummyClientData.proposedName1 }, { label: 'Proposed Name 2', value: dummyClientData.proposedName2 }],
          documents: dynamicDocs
        }
      },
      {
        title: 'Draft MoA & AoA with digital signatures', subtitle: 'Memorandum and Articles of Association', tag: 'Legal documents',
        items: [
          { title: 'MoA — Memorandum of Association (INC-33)', desc: "Defines the company's name, registered office state, objectives (main + ancillary), and liability clause. Download INC-33 template from MCA portal -> Forms & Downloads -> Incorporation Services." },
          { title: 'AoA — Articles of Association (INC-34)', desc: "Defines internal rules: board meetings, share transfer procedures, voting rights, dividend policy, etc. Download INC-34 from MCA portal." },
          { title: 'Sign both documents with DSC', desc: "All directors and subscribers must digitally sign both documents using their registered Class 3 DSC before uploading." },
          { title: 'Tip — use a CA/CS to draft these', desc: "These are legal documents. Any error causes rejection. A Chartered Accountant or Company Secretary can draft these correctly for you in 1-2 days." }
        ],
        caVault: {
          portalLink: 'https://www.mca.gov.in/content/mca/global/en/data-and-reports/forms/company-forms-download.html', portalName: 'MCA Form Downloads',
          fields: [{ label: 'Primary Objective', value: 'Technology Services' }, { label: 'Registered State', value: 'Maharashtra' }, { label: 'Director PAN', value: dummyClientData.pan }],
          documents: dynamicDocs
        }
      },
      {
        title: 'Fill & upload SPICe+ form with all documents', subtitle: 'Main incorporation form — one form does everything', tag: 'Core filing step',
        items: [
          { title: 'What is SPICe+?', desc: "SPICe+ (Simplified Proforma for Incorporating Company Electronically Plus) is the master incorporation form. It covers: name reservation, incorporation, DIN allotment, PAN, TAN, GST, EPFO, ESIC, and bank account opening — all in a single form." },
          { title: 'Part A — Name reservation', desc: "Skip if already done via RUN form. Only fill if you want to reserve name and incorporate simultaneously." },
          { title: 'Part B — Company & director details', desc: "Fill company type, authorized capital, paid-up capital, registered office address, all director details (name, DIN, address, shareholding %)." },
          { title: 'Attach all documents', desc: "Upload: DSC-signed MoA (INC-33), AoA (INC-34), identity & address proofs of all directors, office address proof, consent forms INC-9 and DIR-2." },
          { title: 'Pay government fees & submit', desc: "Fee depends on authorized share capital (approx. ₹2,000-₹10,000). Pay online. Save the challan (payment receipt) safely." }
        ],
        caVault: {
          portalLink: 'https://www.mca.gov.in/content/mca/global/en/mca/e-filing/incorporation/spice.html', portalName: 'SPICe+ Web Form',
          fields: [{ label: 'Company Auth. Capital', value: '₹1,00,000' }, { label: 'Reg. Address', value: dummyClientData.address }, { label: 'Director PAN', value: dummyClientData.pan }],
          documents: dynamicDocs
        }
      },
      {
        title: 'ROC approval → Receive Certificate of Incorporation', subtitle: 'Final verification and legal recognition', tag: '7-10 working days',
        items: [
          { title: 'ROC/CRC reviews your application', desc: "The Registrar of Companies (ROC) or Central Registration Centre (CRC) verifies all documents. The process is faceless and randomized — no physical visit needed." },
          { title: 'Resubmission (if required)', desc: "If any document is missing or incorrect, you receive a resubmission notice. Correct the issue and re-upload within the given time window. Common issues: blurry scan, name mismatch, missing NOC." },
          { title: 'Certificate of Incorporation (CoI) issued', desc: "On successful approval, ROC issues the CoI digitally. It contains your CIN (Corporate Identification Number). PAN and TAN are auto-allotted — no separate application needed." },
          { title: 'Post-incorporation checklist', desc: "Open company bank account (using CoI + MoA + AoA + PAN). Issue share certificates. Register for GST if applicable. Maintain statutory registers and file annual returns with MCA." }
        ],
        caVault: {
          portalLink: 'https://www.mca.gov.in/content/mca/global/en/foportal/fologin.html', portalName: 'MCA Track SRN',
          fields: [{ label: 'SRN Number', value: `E${id.padStart(8, '0')}` }, { label: 'Director PAN', value: dummyClientData.pan }],
          documents: []
        }
      },
      {
        title: 'Share final documents with client', subtitle: 'Deliver all final documents via secure channels', tag: 'Final handover',
        items: [
          { 
            title: 'Share via Email & WhatsApp', 
            desc: 'Send secure download link through both email and WhatsApp to ensure client receives the documents.',
            action: { 
              label: 'Share Documents via Email & WhatsApp', 
              onClick: () => setShowStep8ShareModal(true), 
              icon: <FilePlus size={16} /> 
            } 
          }
        ]
      }
    ];
  };

  const unifiedSteps = getWorkflowSteps();

const renderUnifiedWorkflow = () => {
    return (
      <div style={{ marginTop: '2rem', marginBottom: '3rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: '800' }}>End-to-End Case Workflow</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {unifiedSteps.map((step, idx) => {
            const isExpanded = expandedUnifiedStep === idx;
            const currentStatus = workflowStatus[idx] || 'PENDING';
            const isCompleted = currentStatus === 'COMPLETED';

            return (
              <div
                key={idx}
                style={{
                  background: isExpanded ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${isExpanded ? 'rgba(217, 70, 239, 0.4)' : 'var(--glass-border)'}`,
                  borderRadius: '12px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}
              >
                {/* Header */}
                <div
                  onClick={() => setExpandedUnifiedStep(isExpanded ? null : idx)}
                  style={{
                    padding: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flex: 1 }}>
                    <div style={{
                      width: '42px', height: '42px', borderRadius: '50%',
                      background: isCompleted ? 'rgba(16, 185, 129, 0.15)' : 'rgba(217, 70, 239, 0.1)',
                      color: isCompleted ? '#10B981' : 'var(--primary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: '800', border: `1px solid ${isCompleted ? 'rgba(16, 185, 129, 0.3)' : 'rgba(217, 70, 239, 0.3)'}`,
                      flexShrink: 0
                    }}>
                      {isCompleted ? <CheckCircle size={20} /> : (idx + 1)}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.2rem', color: isCompleted ? '#aaa' : '#fff', textDecoration: isCompleted ? 'line-through' : 'none', transition: 'color 0.3s' }}>{step.title}</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>{step.subtitle}</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '0.75rem', padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', color: '#ccc', whiteSpace: 'nowrap' }}>
                      {step.tag}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Advance next section automatically
                        if (!isCompleted && idx < unifiedSteps.length - 1) {
                          setExpandedUnifiedStep(idx + 1);
                        }
                        handleStepStatusChange(idx, isCompleted ? 'PENDING' : 'COMPLETED');
                      }}
                      style={{
                        padding: '6px 12px',
                        background: isCompleted ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                        border: `1px solid ${isCompleted ? '#10B981' : '#555'}`,
                        color: isCompleted ? '#10B981' : '#fff',
                        borderRadius: '6px',
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {isCompleted ? 'Done' : 'Mark done'}
                    </button>
                    <div style={{ color: '#888', display: 'flex', alignItems: 'center' }}>
                      {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div style={{ padding: '0 1.5rem 1.5rem 4.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '0.5rem', paddingTop: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      {step.items.map((item, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                          <div style={{ marginTop: '0.4rem', flexShrink: 0 }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: isCompleted ? '#10B981' : 'var(--primary)' }} />
                          </div>
                          <div>
                            <h5 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '0.3rem', color: '#eee' }}>{item.title}</h5>
                            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.5', margin: 0 }}>{item.desc}</p>

                            {item.action && (
                              <div style={{ marginTop: '0.8rem' }}>
                                {item.action.onClick ? (
                                  <button onClick={item.action.onClick} style={{ padding: '0.5rem 1rem', background: 'rgba(217, 70, 239, 0.1)', border: '1px solid rgba(217, 70, 239, 0.3)', color: 'var(--primary)', borderRadius: '8px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                    {item.action.icon} {item.action.label}
                                  </button>
                                ) : item.action.link ? (
                                  <Link to={item.action.link} style={{ padding: '0.5rem 1rem', background: 'rgba(217, 70, 239, 0.1)', border: '1px solid rgba(217, 70, 239, 0.3)', color: 'var(--primary)', borderRadius: '8px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', cursor: 'pointer' }}>
                                    {item.action.icon} {item.action.label}
                                  </Link>
                                ) : (
                                  <span style={{ padding: '0.5rem 1rem', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#aaa', borderRadius: '8px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {item.action.icon} {item.action.label}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    {step.caVault && (
                      <CADataVault
                        title="Execution Data Vault"
                        portalLink={step.caVault.portalLink}
                        portalName={step.caVault.portalName}
                        fields={step.caVault.fields}
                        documents={step.caVault.documents}
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#050110', color: '#fff' }}>
      <Navbar />

      <main style={{ paddingTop: '140px', paddingBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>

          <button
            onClick={() => navigate('/dashboard/ca')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '2rem', fontSize: '0.95rem' }}
          >
            <ArrowLeft size={18} /> Back to Dashboard
          </button>

          {/* Header Info Card */}
          <div className="glass-panel" style={{ padding: '2.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <div style={{ width: '80px', height: '80px', background: 'rgba(217, 70, 239, 0.1)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(217, 70, 239, 0.3)' }}>
                <User size={36} color="var(--primary)" />
              </div>
              <div>
                <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>{caseData.name}</h1>
                <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Mail size={16} /> {caseData.email}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Phone size={16} /> {caseData.phone}</span>
                </div>
                <div style={{ padding: '15px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <p style={{ margin: 0, color: '#ddd' }}><strong>Service Required:</strong> {caseData.service}</p>
                  <p style={{ margin: '5px 0 0', color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>"{caseData.message}"</p>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ padding: '8px 16px', background: `${theme.color}15`, color: theme.color, borderRadius: '100px', fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', border: `1px solid ${theme.color}30`, display: 'inline-block', marginBottom: '0.5rem' }}>
                {theme.label}
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Priority: <strong>{caseData.priority}</strong></p>
            </div>
          </div>

          {/* Uploaded Documents Synopsis */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Client Uploaded Documents</h3>
            <button onClick={() => alert('Sending notification to client to upload missing documents...')} style={{ background: 'rgba(217, 70, 239, 0.1)', border: '1px solid rgba(217, 70, 239, 0.3)', color: 'var(--primary)', padding: '8px 16px', borderRadius: '8px', fontSize: '0.9rem', cursor: 'pointer', fontWeight: '600' }}>
              Request Missing Documents
            </button>
          </div>
          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2.5rem', display: 'flex', gap: '1.5rem', flexDirection: 'column' }}>
            {dynamicDocs.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>No documents tracked for this service.</p>
            ) : (
              dynamicDocs.map((doc, idx) => {
                const statusColor = doc.status === 'APPROVED' ? '#10b981' : doc.status === 'REJECTED' ? '#ef4444' : '#f59e0b';
                
                return (
                  <div key={idx} style={{ padding: '1.25rem 1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'flex-start', gap: '1.25rem' }}>
                    <div style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', flexShrink: 0, marginTop: '2px' }}>
                      <FileText size={24} color={statusColor} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                         <h5 style={{ margin: 0, fontSize: '1.1rem', color: '#fff' }}>{doc.title || doc.name}</h5>
                         <span style={{ fontSize: '0.75rem', fontWeight: '700', padding: '4px 8px', borderRadius: '4px', background: `${statusColor}20`, color: statusColor }}>
                            {doc.status.replace('_', ' ')}
                         </span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{doc.desc}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Company Registration Workflow Section */}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
            {/* Quotation Synopsis */}
            <div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Building size={20} color="var(--primary)" /> Service Quotation
              </h3>
              <div className="glass-panel" style={{ padding: '2rem', height: '100%' }}>
                {!caseData.quotation ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1.25rem' }}>
                    <p style={{ color: 'var(--text-muted)', margin: 0 }}>Quotation has not been generated yet.</p>
                    <button 
                      onClick={() => navigate(`/dashboard/ca/case/${id}/quotation`)}
                      className="btn-primary" 
                      style={{ padding: '10px 20px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <Building size={16} /> Generate Quotation
                    </button>
                  </div>
                ) : (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Professional Fee:</span>
                      <span style={{ fontWeight: '600' }}>₹{caseData.quotation.fee}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>GST (18%):</span>
                      <span style={{ fontWeight: '600' }}>₹{caseData.quotation.tax}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.2rem' }}>
                      <span style={{ fontWeight: '700' }}>Total Estimation:</span>
                      <span className="gradient-text" style={{ fontWeight: '800' }}>₹{caseData.quotation.fee + caseData.quotation.tax}</span>
                    </div>
                    <div style={{ padding: '8px 12px', background: caseData.quotation.status === 'PAID' ? 'rgba(16,185,129,0.1)' : 'rgba(139,92,246,0.1)', color: caseData.quotation.status === 'PAID' ? '#10b981' : '#8b5cf6', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700', textAlign: 'center', border: `1px solid ${caseData.quotation.status === 'PAID' ? 'rgba(16,185,129,0.3)' : 'rgba(139,92,246,0.3)'}` }}>
                      STATUS: {caseData.quotation.status}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Work Progress Synopsis */}
            {caseData.service !== 'Company Incorporation' && (
              <div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Activity size={20} color="var(--primary)" /> Execution Milestones
                </h3>
                <div className="glass-panel" style={{ padding: '2rem', height: '100%' }}>
                  {(!caseData.workProgress || caseData.workProgress.length === 0) ? (
                    <p style={{ color: 'var(--text-muted)', margin: 0 }}>Execution has not started. Milestones will appear here.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {caseData.workProgress.map((step, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <CheckCircle size={16} color={step.status === 'COMPLETED' ? '#10b981' : step.status === 'IN_PROGRESS' ? '#3b82f6' : '#555'} />
                            <span style={{ color: step.status === 'COMPLETED' ? '#10b981' : '#ddd', textDecoration: step.status === 'COMPLETED' ? 'line-through' : 'none', fontSize: '0.95rem' }}>
                              {step.step}
                            </span>
                          </div>
                          <span style={{ fontSize: '0.7rem', fontWeight: '700', color: step.status === 'COMPLETED' ? '#10b981' : step.status === 'IN_PROGRESS' ? '#3b82f6' : '#888', background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px' }}>
                            {step.status.replace('_', ' ')}
                          </span>
                        </div>
                      ))}
                      {caseData.submissionDetails && (
                        <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)' }}>
                          <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem', color: '#10b981' }}>Submission Details</h4>
                          <p style={{ margin: '0 0 0.5rem', fontSize: '0.9rem' }}><strong style={{ color: 'var(--text-muted)' }}>Portal:</strong> {caseData.submissionDetails.portalName}</p>
                          {caseData.submissionDetails.arn && <p style={{ margin: '0 0 0.5rem', fontSize: '0.9rem' }}><strong style={{ color: 'var(--text-muted)' }}>ARN:</strong> {caseData.submissionDetails.arn}</p>}
                          <p style={{ margin: 0, fontSize: '0.9rem' }}>
                            <strong style={{ color: 'var(--text-muted)' }}>Track:</strong>
                            <a href={caseData.submissionDetails.checkLink} target="_blank" rel="noreferrer" style={{ color: '#3b82f6', textDecoration: 'none', marginLeft: '0.5rem' }}>
                              {caseData.submissionDetails.checkLink} <ExternalLink size={12} />
                            </a>
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Action Sections / Unified Workflow dynamically driven by service type */}
          {renderUnifiedWorkflow()}

        </div>
      </main>

      {/* Contact Modal */}
      {showContactModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(5px)' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel"
            style={{ padding: '2.5rem 2rem', width: '90%', maxWidth: '420px', position: 'relative', border: '1px solid var(--glass-border)' }}
          >
            <button
              onClick={() => setShowContactModal(false)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'var(--text-muted)', cursor: 'pointer', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
              onMouseOver={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
              onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
            >
              <X size={18} />
            </button>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem', textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
              <MessageSquare size={24} color="var(--primary)" /> Reach Out
            </h3>
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '2rem', fontSize: '0.95rem' }}>
              How would you like to connect with <strong>{caseData.name}</strong>?
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* WhatsApp Option */}
              <a
                href={`https://wa.me/${caseData.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1.2rem', padding: '1.2rem', background: 'rgba(37, 211, 102, 0.05)', border: '1px solid rgba(37, 211, 102, 0.2)', borderRadius: '16px', color: '#fff', transition: 'all 0.2s' }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(37, 211, 102, 0.15)'; e.currentTarget.style.borderColor = 'rgba(37, 211, 102, 0.4)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(37, 211, 102, 0.05)'; e.currentTarget.style.borderColor = 'rgba(37, 211, 102, 0.2)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <div style={{ padding: '12px', background: 'rgba(37, 211, 102, 0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MessageSquare size={28} color="#25D366" />
                </div>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '1.1rem', color: '#25D366', marginBottom: '2px' }}>WhatsApp direct</div>
                  <div style={{ fontSize: '0.85rem', color: '#aaa', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Phone size={12} /> {caseData.phone}
                  </div>
                </div>
              </a>

              {/* Gmail / Open Web Option */}
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${caseData.email}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1.2rem', padding: '1.2rem', background: 'rgba(234, 67, 53, 0.05)', border: '1px solid rgba(234, 67, 53, 0.2)', borderRadius: '16px', color: '#fff', transition: 'all 0.2s' }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(234, 67, 53, 0.15)'; e.currentTarget.style.borderColor = 'rgba(234, 67, 53, 0.4)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(234, 67, 53, 0.05)'; e.currentTarget.style.borderColor = 'rgba(234, 67, 53, 0.2)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <div style={{ padding: '12px', background: 'rgba(234, 67, 53, 0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={28} color="#EA4335" />
                </div>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '1.1rem', color: '#EA4335', marginBottom: '2px' }}>Gmail directly</div>
                  <div style={{ fontSize: '0.85rem', color: '#aaa', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Mail size={12} /> {caseData.email}
                  </div>
                </div>
              </a>

              {/* Native Mail App / Default Client */}
              <div style={{ marginTop: '0.5rem', textAlign: 'center' }}>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Or use your <a href={`mailto:${caseData.email}`} style={{ color: 'var(--primary)', textDecoration: 'underline' }}>default mail app</a>.
                </p>
              </div>

            </div>
          </motion.div>
        </div>
      )}
      {/* Draft Share Modal */}
      {showDraftShareModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ background: '#110c1f', padding: '2.5rem', borderRadius: '16px', maxWidth: '450px', width: '100%', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.4rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.8rem' }}><FilePlus color="var(--primary)" /> Upload & Share Work</h3>
              <button onClick={() => setShowDraftShareModal(false)} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={24} /></button>
            </div>
            
            {!uploadedDraftFilename ? (
              <label style={{ display: 'block', background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '12px', border: '1px dashed rgba(255,255,255,0.2)', textAlign: 'center', marginBottom: '2rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}>
                <FilePlus size={40} color="#8b5cf6" style={{ marginBottom: '1rem' }} />
                <h4 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>Click to Upload Final Documentation</h4>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Supported formats: PDF, ZIP (Max 25MB)</p>
                <input 
                  type="file" 
                  style={{ display: 'none' }} 
                  accept=".pdf,.zip"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setUploadedDraftFilename(e.target.files[0].name);
                    }
                  }}
                />
              </label>
            ) : (
              <div style={{ background: 'rgba(16, 185, 129, 0.05)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)', textAlign: 'center', marginBottom: '2rem' }}>
                <CheckCircle size={40} color="#10B981" style={{ marginBottom: '1rem' }} />
                <h4 style={{ margin: '0 0 0.5rem', fontSize: '1rem', color: '#10B981' }}>Documentation Uploaded</h4>
                <p style={{ margin: '0 0 1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{uploadedDraftFilename}</p>
                <button onClick={() => setUploadedDraftFilename(null)} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem' }}>Remove File</button>
              </div>
            )}

            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', textAlign: 'center' }}>Choose a secure channel to notify the client and share the access link.</p>

            <div style={{ display: 'grid', gap: '1rem', opacity: !uploadedDraftFilename ? 0.5 : 1, pointerEvents: !uploadedDraftFilename ? 'none' : 'auto' }}>
              <button 
                onClick={() => {
                  const message = encodeURIComponent(`Hello ${caseData.name}, your total draft work and final documents have been uploaded to your dashboard. Please log in to review and download them.`);
                  window.open(`https://wa.me/${caseData.phone.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
                  setShowDraftShareModal(false);
                }}
                style={{ width: '100%', padding: '1.2rem', background: 'rgba(37, 211, 102, 0.1)', color: '#25D366', border: '1px solid rgba(37, 211, 102, 0.3)', borderRadius: '12px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', transition: 'all 0.2s' }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(37, 211, 102, 0.2)' }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(37, 211, 102, 0.1)' }}
              >
                <MessageSquare size={20} /> Share via WhatsApp
              </button>
              
              <button 
                onClick={() => {
                  const body = encodeURIComponent(`Hello ${caseData.name},\n\nYour total draft work and final documents have been successfully prepared and uploaded to your secure client dashboard.\n\nPlease log in to review and download your file package.\n\nBest Regards,\nVirtual CA Team`);
                  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${caseData.email}&su=${encodeURIComponent('Your Final Draft Work is Ready - Virtual CA')}&body=${body}`, '_blank');
                  setShowDraftShareModal(false);
                }}
                style={{ width: '100%', padding: '1.2rem', background: 'rgba(234, 67, 53, 0.1)', color: '#EA4335', border: '1px solid rgba(234, 67, 53, 0.3)', borderRadius: '12px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', transition: 'all 0.2s' }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(234, 67, 53, 0.2)' }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(234, 67, 53, 0.1)' }}
              >
                <Mail size={20} /> Share via Gmail
              </button>
            </div>
          </motion.div>
        </div>
      )}
      {/* Step 8 Share Modal */}
      {showStep8ShareModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ background: '#110c1f', padding: '2.5rem', borderRadius: '16px', maxWidth: '500px', width: '100%', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.4rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.8rem' }}><FilePlus color="var(--primary)" /> Share Final Documents</h3>
              <button onClick={() => setShowStep8ShareModal(false)} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={24} /></button>
            </div>

            {!step8Files.length ? (
              <label style={{ display: 'block', background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '12px', border: '1px dashed rgba(255,255,255,0.2)', textAlign: 'center', marginBottom: '2rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}>
                <FilePlus size={40} color="#8b5cf6" style={{ marginBottom: '1rem' }} />
                <h4 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>Upload Final Documents</h4>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Certificate of Incorporation, MoA, AoA, PAN/TAN, etc. (PDF, ZIP, DOC - Max 50MB)</p>
                <input
                  type="file"
                  multiple
                  style={{ display: 'none' }}
                  accept=".pdf,.zip,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      const files = Array.from(e.target.files);
                      setStep8Files(files);
                    }
                  }}
                />
              </label>
            ) : (
              <div style={{ background: 'rgba(16, 185, 129, 0.05)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <CheckCircle size={24} color="#10B981" />
                  <h4 style={{ margin: 0, fontSize: '1rem', color: '#10B981' }}>Documents Uploaded ({step8Files.length} files)</h4>
                </div>
                <div style={{ maxHeight: '120px', overflowY: 'auto', marginBottom: '1rem' }}>
                  {step8Files.map((file, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '6px', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.85rem', color: '#fff' }}>{file.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{(file.size / 1024 / 1024).toFixed(1)}MB</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => setStep8Files([])} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem' }}>Remove All Files</button>
              </div>
            )}

            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', textAlign: 'center' }}>Share secure download links through email and WhatsApp.</p>

            <div style={{ display: 'grid', gap: '1rem', opacity: !step8Files.length ? 0.5 : 1, pointerEvents: !step8Files.length ? 'none' : 'auto' }}>
              <button
                onClick={() => {
                  // Generate a mock secure link (in real app, this would upload to server and get actual link)
                  const secureLink = `https://virtual-ca-share.com/download/${caseData.id}/${Date.now()}`;

                  const message = encodeURIComponent(`Hello ${caseData.name},\n\nYour final company incorporation documents are ready!\n\n📋 Documents included:\n${step8Files.map(f => `• ${f.name}`).join('\n')}\n\n🔗 Secure Download Link: ${secureLink}\n\nPlease download and keep these documents safe.\n\nBest Regards,\nVirtual CA Team`);

                  window.open(`https://wa.me/${caseData.phone.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
                  setShowStep8ShareModal(false);
                  setStep8Files([]);
                }}
                style={{ width: '100%', padding: '1.2rem', background: 'rgba(37, 211, 102, 0.1)', color: '#25D366', border: '1px solid rgba(37, 211, 102, 0.3)', borderRadius: '12px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', transition: 'all 0.2s' }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(37, 211, 102, 0.2)' }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(37, 211, 102, 0.1)' }}
              >
                <MessageSquare size={20} /> Share via WhatsApp
              </button>

              <button
                onClick={() => {
                  // Generate a mock secure link (in real app, this would upload to server and get actual link)
                  const secureLink = `https://virtual-ca-share.com/download/${caseData.id}/${Date.now()}`;

                  const body = encodeURIComponent(`Hello ${caseData.name},

Your final company incorporation documents are ready!

📋 Documents included:
${step8Files.map(f => `• ${f.name}`).join('\n')}

🔗 Secure Download Link: ${secureLink}

Please download and keep these documents safe.

Best Regards,
Virtual CA Team`);

                  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${caseData.email}&su=${encodeURIComponent('Your Final Company Documents - Virtual CA')}&body=${body}`, '_blank');
                  setShowStep8ShareModal(false);
                  setStep8Files([]);
                }}
                style={{ width: '100%', padding: '1.2rem', background: 'rgba(234, 67, 53, 0.1)', color: '#EA4335', border: '1px solid rgba(234, 67, 53, 0.3)', borderRadius: '12px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', transition: 'all 0.2s' }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(234, 67, 53, 0.2)' }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(234, 67, 53, 0.1)' }}
              >
                <Mail size={20} /> Share via Gmail
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
};

export default CaseDetails;
