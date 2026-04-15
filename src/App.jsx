import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Auth from './pages/Auth';
import ForgotPassword from './pages/ForgotPassword';
import Pricing from './pages/Pricing';
import ServiceDetail from './pages/ServiceDetail';
import Contact from './pages/Contact';
import CompanyRegistrationGuide from './pages/CompanyRegistrationGuide';
import DashBoard from './pages/DashBoard'; // Launcher Hub
import AdminDashboard from './pages/AdminDashboard';
import CADashboard from './pages/CADashboard';
import ClientDashboard from './pages/ClientDashboard';

// CA Workflow Pages
import CaseDetails from './pages/ca/CaseDetails';
import DocumentVerification from './pages/ca/DocumentVerification';
import Quotation from './pages/ca/Quotation';
import WorkProgress from './pages/ca/WorkProgress';
import CAProfile from './pages/ca/CAProfile';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/signup" element={<Auth />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/company-registration-guide" element={<CompanyRegistrationGuide />} />
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/ca" element={<CADashboard />} />
          <Route path="/dashboard/ca/case/:id" element={<CaseDetails />} />
          <Route path="/dashboard/ca/case/:id/verify-documents" element={<DocumentVerification />} />
          <Route path="/dashboard/ca/case/:id/quotation" element={<Quotation />} />
          <Route path="/dashboard/ca/case/:id/work-progress" element={<WorkProgress />} />
          <Route path="/dashboard/ca/profile" element={<CAProfile />} />
          <Route path="/dashboard/client" element={<ClientDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
