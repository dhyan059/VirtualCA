import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { User, Mail, Phone, Calendar, Briefcase, Hash, Lock, CheckCircle, ArrowLeft, CreditCard, Building, Smartphone } from 'lucide-react';

const CAProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    caNumber: '',
    experience: '',
    password: '',
    bankAccountName: '',
    bankAccount: '',
    ifscCode: '',
    upiId: ''
  });

  const [age, setAge] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('caProfile');
    if (saved) {
      const parsed = JSON.parse(saved);
      setFormData(prev => ({
        ...prev,
        ...parsed,
        phone: parsed.phone || '',
        dob: parsed.dob || '',
        experience: parsed.experience || '',
        bankAccountName: parsed.bankAccountName || '',
        bankAccount: parsed.bankAccount || '',
        ifscCode: parsed.ifscCode || '',
        upiId: parsed.upiId || '',
        password: '' // Don't prefill password
      }));
    }
  }, []);

  // Auto calculate age
  useEffect(() => {
    if (formData.dob) {
      const birthDate = new Date(formData.dob);
      const today = new Date();
      let calculatedAge = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }
      setAge(calculatedAge.toString());
    } else {
      setAge('');
    }
  }, [formData.dob]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.dob || !formData.caNumber || !formData.experience || !formData.bankAccountName || !formData.bankAccount || !formData.ifscCode || !formData.upiId) {
      alert("Please fill all required details before saving.");
      return;
    }

    // Save to local storage
    const updatedProfile = {
      ...formData,
      isNew: false,
      completed: true
    };

    // We don't want to save plain text passwords in a real app, 
    // but for the mock auth state, we can just omit it or pretend it updated.
    delete updatedProfile.password;

    localStorage.setItem('caProfile', JSON.stringify(updatedProfile));

    alert("Profile saved successfully!");
    navigate('/dashboard/ca');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#050110', color: '#fff' }}>
      <Navbar />

      <main style={{ paddingTop: '140px', paddingBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 2rem' }}>

          <button
            onClick={() => navigate('/dashboard/ca')}
            className="btn-outline"
            style={{ marginBottom: '2rem', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', color: 'var(--primary)', border: '1px solid var(--primary)', borderRadius: '8px', cursor: 'pointer' }}
          >
            <ArrowLeft size={16} /> Back to Dashboard
          </button>

          <header style={{ marginBottom: '2.5rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--heading-font)' }}>
              CA <span className="gradient-text">Profile</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Update your professional details to access cases.</p>
          </header>

          <div className="glass-panel" style={{ padding: '3rem', border: '1px solid var(--glass-border)' }}>
            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

              {/* Row 1 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Full Name *</label>
                  <div style={{ position: 'relative' }}>
                    <User style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                    <input type="text" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} required />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Email Address (Updateable) *</label>
                  <div style={{ position: 'relative' }}>
                    <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                    <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} required />
                  </div>
                </div>
              </div>

              {/* Row 2 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Mobile Number (Updateable) *</label>
                  <div style={{ position: 'relative' }}>
                    <Phone style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="e.g. 9876543210" style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} required />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Date of Birth *</label>
                    <div style={{ position: 'relative' }}>
                      <Calendar style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                      <input type="date" name="dob" value={formData.dob} onChange={handleChange} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} required />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Age</label>
                    <input type="text" value={age} disabled style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', padding: '12px', borderRadius: '12px', color: 'var(--text-muted)', textAlign: 'center' }} />
                  </div>
                </div>
              </div>

              <hr style={{ borderTop: '1px solid rgba(255,255,255,0.1)', margin: '1rem 0' }} />

              {/* Row 3 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>CA Registration Number *</label>
                  <div style={{ position: 'relative' }}>
                    <Hash style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                    <input type="text" name="caNumber" value={formData.caNumber} onChange={handleChange} placeholder="ICAI-123456" style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} required />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Work Experience (Years) *</label>
                  <div style={{ position: 'relative' }}>
                    <Briefcase style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                    <input type="number" name="experience" min="0" value={formData.experience} onChange={handleChange} placeholder="e.g. 5" style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} required />
                  </div>
                </div>
              </div>

              {/* Bank Details Section */}
              <hr style={{ borderTop: '1px solid rgba(255,255,255,0.1)', margin: '1rem 0' }} />
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1.5rem', color: '#fff' }}>Bank Details for Client Payments</h3>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Bank Account Name *</label>
                  <div style={{ position: 'relative' }}>
                    <User style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                    <input type="text" name="bankAccountName" value={formData.bankAccountName} onChange={handleChange} placeholder="e.g. John Doe" style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} required />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Bank Account Number *</label>
                    <div style={{ position: 'relative' }}>
                      <CreditCard style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                      <input type="text" name="bankAccount" value={formData.bankAccount} onChange={handleChange} placeholder="e.g. 123456789012" style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} required />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>IFSC Code *</label>
                    <div style={{ position: 'relative' }}>
                      <Building style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                      <input type="text" name="ifscCode" value={formData.ifscCode} onChange={handleChange} placeholder="e.g. SBIN0001234" style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} required />
                    </div>
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>UPI ID *</label>
                  <div style={{ position: 'relative' }}>
                    <Smartphone style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                    <input type="text" name="upiId" value={formData.upiId} onChange={handleChange} placeholder="e.g. yourname@upi" style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} required />
                  </div>
                </div>
              </div>

              <hr style={{ borderTop: '1px solid rgba(255,255,255,0.1)', margin: '1rem 0' }} />

              {/* Row 4 (Password Update) */}
              <div>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Update Password (Optional)</label>
                <div style={{ position: 'relative' }}>
                  <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                  <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter new password if you want to change it" style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff' }} />
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '14px', marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
                Save Profile & Continue <CheckCircle size={20} />
              </button>
            </form>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CAProfile;
