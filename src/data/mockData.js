// Using let instead of const so we can mutate the global state array directly in memory for the prototype.
export let mockCases = [
  { 
    id: '1', 
    name: 'Rahul Sharma', 
    email: 'rahul@tech.com', 
    phone: '919876543210', 
    service: 'Company Incorporation', 
    message: 'Registering my new SaaS startup as Pvt Ltd.', 
    status: 'DOCUMENTS_RECEIVED', 
    date: 'Just now', 
    priority: 'HIGH',
    docsStatus: 'UPLOADED',
    uploadedDocs: [
      { id: 'd1', name: 'Aadhar Card', type: 'PDF', status: 'PENDING_REVIEW' },
      { id: 'd2', name: 'PAN Card', type: 'PDF', status: 'PENDING_REVIEW' }
    ],
    quotation: null,
    workProgress: [
      { step: 'Collect all documents (PAN, Aadhaar, photos, address proof, office proof)', status: 'IN_PROGRESS', description: 'Gathering and verifying all required documents from client' },
      { step: 'Get DSC + DIN for all directors', status: 'PENDING', description: 'Will initiate DSC and DIN application' },
      { step: 'Register on MCA portal & set up account', status: 'PENDING', description: 'MCA account registration pending' },
      { step: 'Reserve company name via RUN form', status: 'PENDING', description: 'Will submit RUN form after document collection' },
      { step: 'Draft MoA & AoA with digital signatures', status: 'PENDING', description: 'Will prepare after name reservation' },
      { step: 'Fill & upload SPICe+ form with all documents', status: 'PENDING', description: 'Will upload once all documents are ready' },
      { step: 'ROC approval → Receive Certificate of Incorporation', status: 'PENDING', description: 'Final step after all submissions' }
    ]
  },
  { 
    id: '2', 
    name: 'Priya Verma', 
    email: 'v.priya@llp.in', 
    phone: '919000000055', 
    service: 'Company Incorporation', 
    message: 'Registering my consulting firm as a Pvt Ltd company.', 
    status: 'VERIFIED', 
    date: '2h ago', 
    priority: 'MEDIUM',
    docsStatus: 'VERIFIED',
    uploadedDocs: [
      { id: 'd1', name: 'Aadhar Card', type: 'PDF', status: 'APPROVED' },
      { id: 'd3', name: 'Electricity Bill', type: 'PDF', status: 'APPROVED' },
      { id: 'd4', name: 'PAN Card', type: 'PDF', status: 'APPROVED' }
    ],
    quotation: null,
    workProgress: [
      { step: 'Collect all documents (PAN, Aadhaar, photos, address proof, office proof)', status: 'COMPLETED', description: 'All documents collected from Directors' },
      { step: 'Get DSC + DIN for all directors', status: 'IN_PROGRESS', description: 'DSC and DIN application in progress' },
      { step: 'Register on MCA portal & set up account', status: 'PENDING', description: 'MCA account registration pending' },
      { step: 'Reserve company name via RUN form', status: 'PENDING', description: 'Awaiting DSC completion' },
      { step: 'Draft MoA & AoA with digital signatures', status: 'PENDING', description: 'Awaiting name reservation' },
      { step: 'Fill & upload SPICe+ form with all documents', status: 'PENDING', description: 'Awaiting draft completion' },
      { step: 'ROC approval → Receive Certificate of Incorporation', status: 'PENDING', description: 'Final step' },
      { step: 'Share final documents with client', status: 'PENDING', description: 'Share all completion documents, Certificate of Incorporation, and registration details via email and WhatsApp' }
    ]
  },
  { 
    id: '3', 
    name: 'Amit Patel', 
    email: 'amit@patel.me', 
    phone: '918888888888', 
    service: 'ITR Filing', 
    message: 'Urgent ITR filing for FY 2023-24.', 
    status: 'QUOTATION_SENT', 
    date: '5h ago', 
    priority: 'HIGH',
    docsStatus: 'VERIFIED',
    uploadedDocs: [
      { id: 'd4', name: 'Form 16', type: 'PDF', status: 'APPROVED' },
      { id: 'd5', name: 'Bank Statement', type: 'PDF', status: 'APPROVED' }
    ],
    quotation: {
      fee: 2500,
      tax: 450,
      notes: 'Standard ITR Filing for Salaried Employee',
      status: 'SENT'
    },
    workProgress: [
      { step: 'Document collection and verification', status: 'COMPLETED', description: 'Collect PAN, Aadhar, address proof, bank details, and business documents' },
      { step: 'Tax computation and planning', status: 'COMPLETED', description: 'Analyze income sources, deductions, and tax liability calculation' },
      { step: 'ITR form preparation and filing', status: 'IN_PROGRESS', description: 'Prepare appropriate ITR form (ITR-1, ITR-2, ITR-3, etc.) and file with Income Tax Department' },
      { step: 'Processing and verification', status: 'PENDING', description: 'Monitor filing status, respond to any queries from IT department' },
      { step: 'Refund processing (if applicable)', status: 'PENDING', description: 'Track refund status and ensure timely credit to bank account' },
      { step: 'Share final documents with client', status: 'PENDING', description: 'Share ITR acknowledgment, tax computation sheet, and refund details via email and WhatsApp' }
    ]
  },
  { 
    id: '4', 
    name: 'Sneha Rao', 
    email: 'sneha@studio.art', 
    phone: '917777777777', 
    service: 'Audit', 
    message: 'Annual audit requirement for studio.', 
    status: 'IN_PROGRESS', 
    date: '1d ago', 
    priority: 'LOW',
    docsStatus: 'VERIFIED',
    uploadedDocs: [
      { id: 'd6', name: 'Financial Statements', type: 'PDF', status: 'APPROVED' }
    ],
    quotation: {
      fee: 15000,
      tax: 2700,
      notes: 'Comprehensive Annual Audit',
      status: 'PAID'
    },
    workProgress: [
      { step: 'Data Entry & Audit Setup', status: 'COMPLETED' },
      { step: 'Draft Audit Report Generation', status: 'IN_PROGRESS' },
      { step: 'Client Draft Review', status: 'PENDING' },
    ]
  },
  {
    id: '5',
    name: 'Vikram Singh',
    email: 'vikram@builder.in',
    phone: '916666666666',
    service: 'Company Incorporation',
    message: 'Registered my new private limited company.',
    status: 'IN_PROGRESS',
    date: '2d ago',
    priority: 'HIGH',
    docsStatus: 'VERIFIED',
    uploadedDocs: [
      { id: 'd7', name: 'Aadhar Card', type: 'PDF', status: 'APPROVED' },
      { id: 'd8', name: 'PAN Card', type: 'PDF', status: 'APPROVED' },
      { id: 'd9', name: 'Rental Agreement', type: 'PDF', status: 'APPROVED' },
      { id: 'd10', name: 'Office Proof', type: 'PDF', status: 'APPROVED' },
      { id: 'd11', name: 'Passport Photos', type: 'IMG', status: 'APPROVED' }
    ],
    quotation: {
      fee: 25000,
      tax: 4500,
      notes: 'Complete Company Registration - Pvt Ltd with DIN, DSC, and Incorporation',
      status: 'PAID'
    },
    workProgress: [
      { step: 'Collect all documents (PAN, Aadhaar, photos, address proof, office proof)', status: 'COMPLETED', description: 'All required documents collected and verified' },
      { step: 'Get DSC + DIN for all directors', status: 'COMPLETED', description: 'Digital Signature Certificates and Director Identification Numbers obtained' },
      { step: 'Register on MCA portal & set up account', status: 'COMPLETED', description: 'MCA (Ministry of Corporate Affairs) account created and configured' },
      { step: 'Reserve company name via RUN form', status: 'COMPLETED', description: 'Company name "Vikram Tech Solutions Pvt Ltd" reserved with ROC' },
      { step: 'Draft MoA & AoA with digital signatures', status: 'COMPLETED', description: 'Memorandum of Association and Articles of Association drafted and digitally signed' },
      { step: 'Fill & upload SPICe+ form with all documents', status: 'IN_PROGRESS', description: 'SPICe+ form being filled and documents uploaded to MCA portal' },
      { step: 'ROC approval → Receive Certificate of Incorporation', status: 'PENDING', description: 'Awaiting ROC final approval and CoI issuance' },
      { step: 'Share final documents with client', status: 'PENDING', description: 'Share all completion documents, Certificate of Incorporation, and registration details via email and WhatsApp' }
    ]
  },
  {
    id: '6',
    name: 'Neha Desai',
    email: 'neha@innovations.ai',
    phone: '919000000077',
    service: 'Company Incorporation',
    message: 'New startup looking for quick company registration.',
    status: 'DOCUMENTS_RECEIVED',
    date: '4h ago',
    priority: 'HIGH',
    docsStatus: 'UPLOADED',
    uploadedDocs: [
      { id: 'd12', name: 'Aadhar Card', type: 'PDF', status: 'PENDING_REVIEW' },
      { id: 'd13', name: 'PAN Card', type: 'PDF', status: 'PENDING_REVIEW' }
    ],
    quotation: null,
    workProgress: [
      { step: 'Collect all documents (PAN, Aadhaar, photos, address proof, office proof)', status: 'IN_PROGRESS', description: 'Gathering and verifying all required documents from client' },
      { step: 'Get DSC + DIN for all directors', status: 'PENDING', description: 'Will initiate DSC and DIN application' },
      { step: 'Register on MCA portal & set up account', status: 'PENDING', description: 'MCA account registration pending' },
      { step: 'Reserve company name via RUN form', status: 'PENDING', description: 'Will submit RUN form after document collection' },
      { step: 'Draft MoA & AoA with digital signatures', status: 'PENDING', description: 'Will prepare after name reservation' },
      { step: 'Fill & upload SPICe+ form with all documents', status: 'PENDING', description: 'Will upload once all documents are ready' },
      { step: 'ROC approval → Receive Certificate of Incorporation', status: 'PENDING', description: 'Final step after all submissions' },
      { step: 'Share final documents with client', status: 'PENDING', description: 'Share all completion documents, Certificate of Incorporation, and registration details via email and WhatsApp' }
    ]
  },
  {
    id: '7',
    name: 'Rajesh Kumar',
    email: 'rajesh@manufacturing.com',
    phone: '919111111199',
    service: 'Company Incorporation',
    message: 'Veteran entrepreneur registering second company.',
    status: 'COMPLETED',
    date: '5d ago',
    priority: 'MEDIUM',
    docsStatus: 'VERIFIED',
    uploadedDocs: [
      { id: 'd14', name: 'Aadhar Card', type: 'PDF', status: 'APPROVED' },
      { id: 'd15', name: 'PAN Card', type: 'PDF', status: 'APPROVED' },
      { id: 'd16', name: 'Electricity Bill', type: 'PDF', status: 'APPROVED' },
      { id: 'd17', name: 'Lease Agreement', type: 'PDF', status: 'APPROVED' },
      { id: 'd18', name: 'Photos', type: 'IMG', status: 'APPROVED' }
    ],
    quotation: {
      fee: 25000,
      tax: 4500,
      notes: 'Complete Company Incorporation Package',
      status: 'PAID'
    },
    workProgress: [
      { step: 'Collect all documents (PAN, Aadhaar, photos, address proof, office proof)', status: 'COMPLETED', description: 'All documents collected from Directors' },
      { step: 'Get DSC + DIN for all directors', status: 'COMPLETED', description: 'DSC and DIN obtained for 2 directors' },
      { step: 'Register on MCA portal & set up account', status: 'COMPLETED', description: 'MCA Portal account created' },
      { step: 'Reserve company name via RUN form', status: 'COMPLETED', description: '"Kumar Manufacturing Pvt Ltd" approved by ROC' },
      { step: 'Draft MoA & AoA with digital signatures', status: 'COMPLETED', description: 'Documents prepared and digitally signed' },
      { step: 'Fill & upload SPICe+ form with all documents', status: 'COMPLETED', description: 'SPICe+ form submitted to MCA' },
      { step: 'ROC approval → Receive Certificate of Incorporation', status: 'COMPLETED', description: 'Certificate of Incorporation received (Reg. No: U74900MH2024PTC123456)' },
      { step: 'Share final documents with client', status: 'PENDING', description: 'Share all completion documents, Certificate of Incorporation, and registration details via email and WhatsApp' }
    ]
  },
  {
    id: '8',
    name: 'Suresh Traders',
    email: 'suresh@traders.in',
    phone: '918888888899',
    service: 'GST Registration',
    message: 'We crossed the 40L turnover limit, need GST urgently.',
    status: 'DOCUMENTS_RECEIVED',
    date: '1h ago',
    priority: 'HIGH',
    docsStatus: 'UPLOADED',
    uploadedDocs: [
      { id: 'd19', name: 'Aadhar Card', type: 'PDF', status: 'PENDING_REVIEW' },
      { id: 'd20', name: 'PAN Card', type: 'PDF', status: 'PENDING_REVIEW' },
      { id: 'd21', name: 'Electricity Bill', type: 'PDF', status: 'PENDING_REVIEW' }
    ],
    quotation: null,
    workProgress: [
      { step: 'Document verification and business details', status: 'IN_PROGRESS', description: 'Verify PAN, Aadhar, address proof, and business registration documents' },
      { step: 'GST application preparation (REG-01)', status: 'PENDING', description: 'Prepare and fill GST REG-01 application form with all required details' },
      { step: 'ARN generation and payment processing', status: 'PENDING', description: 'Submit application, generate Application Reference Number (ARN), and process payment' },
      { step: 'GST certificate issuance', status: 'PENDING', description: 'Monitor application status and receive GST registration certificate' },
      { step: 'GST portal setup and training', status: 'PENDING', description: 'Set up GST portal access and provide basic training on GST compliance' },
      { step: 'Share final documents with client', status: 'PENDING', description: 'Share GST certificate, registration details, and compliance guidelines via email and WhatsApp' }
    ]
  }
];

export const updateCase = (id, updates) => {
  mockCases = mockCases.map(c => c.id === id ? { ...c, ...updates } : c);
};
