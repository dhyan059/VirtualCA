import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, ArrowLeft, Share2, Globe, CheckCircle, Briefcase, Key, Phone } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Auth = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mode, setMode] = useState(location.pathname.includes('signup') ? 'signup' : 'login');
  const [role, setRole] = useState('ca');
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '', password: '', caNumber: '' });
  
  // OTP States
  const [showOtp, setShowOtp] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpTarget, setOtpTarget] = useState('email'); // 'email' or 'mobile'

  const toggleMode = () => {
    const newMode = mode === 'login' ? 'signup' : 'login';
    setMode(newMode);
    setShowOtp(false); // Reset OTP state on toggle
    navigate(newMode === 'login' ? '/login' : '/signup');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const processAuth = () => {
    if (role === 'ca') {
      if (mode === 'signup') {
        // New CA User - incomplete profile
        localStorage.setItem('caProfile', JSON.stringify({ isNew: true, completed: false, email: formData.email, name: formData.name, mobile: formData.mobile, caNumber: formData.caNumber }));
      } else {
        // Fix missing profile for regular login
        if (!localStorage.getItem('caProfile')) {
          localStorage.setItem('caProfile', JSON.stringify({ isNew: false, completed: true, email: formData.email, name: formData.name || 'Existing CA' }));
        }
      }
      navigate('/dashboard/ca');
    } else {
      // Client Route
      navigate('/dashboard/client'); 
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!formData.email) {
      alert("Please enter your email address first");
      return;
    }

    if (mode === 'signup' && role === 'ca') {
      if (otpTarget === 'mobile' && !formData.mobile) {
        alert("Please enter your mobile number for verification.");
        return;
      }
      const fakeOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(fakeOtp);
      setShowOtp(true);
      const target = otpTarget === 'mobile' ? formData.mobile : formData.email;
      console.log(`%c[AUTH OTP] Your CA signup OTP for ${target} is: ${fakeOtp}`, 'color: #D946EF; font-weight: bold; font-size: 14px; background: rgba(217, 70, 239, 0.1); padding: 4px 8px; border-radius: 4px;');
      return;
    }

    // Mock standard password verification
    processAuth();
  };

  const handleSendOtp = () => {
    if (!formData.email) {
      alert("Please enter your email address first");
      return;
    }
    const fakeOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(fakeOtp);
    setShowOtp(true);
    console.log(`%c[AUTH OTP] Your login OTP for ${formData.email} is: ${fakeOtp}`, 'color: #D946EF; font-weight: bold; font-size: 14px; background: rgba(217, 70, 239, 0.1); padding: 4px 8px; border-radius: 4px;');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpInput === generatedOtp) {
      processAuth();
    } else {
      alert("Invalid OTP! Please check the console output and try again.");
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
      {/* Unique Floating Back Button */}
      <Link to="/" style={{ position: 'absolute', top: '2rem', left: '2rem', zIndex: 10, textDecoration: 'none' }}>
        <motion.div 
          whileHover={{ width: '160px' }}
          style={{ height: '48px', width: '48px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '24px', display: 'flex', alignItems: 'center', padding: '0 12px', gap: '12px', overflow: 'hidden', whiteSpace: 'nowrap', backdropFilter: 'blur(10px)' }}
        >
          <ArrowLeft size={20} color="var(--primary)" />
          <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: '500' }}>Back to Home</span>
        </motion.div>
      </Link>

      {/* Background Glows */}
      <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '600px', height: '600px', background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)', filter: 'blur(120px)', zIndex: 0 }}></div>
      <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)', filter: 'blur(100px)', zIndex: 0 }}></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel" 
        style={{ width: '100%', maxWidth: '450px', padding: '3rem', position: 'relative', zIndex: 1, boxShadow: '0 40px 80px rgba(0,0,0,0.5)' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
             <div style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 'bold', fontSize: '1.2rem' }}>F</div>
             <span className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Finerva</span>
          </Link>
          <h2 style={{ fontFamily: 'var(--heading-font)', fontSize: '2rem', marginBottom: '0.5rem' }}>
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            {mode === 'login' ? 'Enter your credentials to access your portal' : (role === 'ca' ? 'Register your firm on the Finerva Network' : 'Start your financial intelligence journey today')}
          </p>

          {/* Role Selector */}
          {!showOtp && (
            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '0.25rem', marginTop: '2rem' }}>
              <button
                type="button"
                onClick={() => setRole('client')}
                style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', background: role === 'client' ? 'var(--primary)' : 'transparent', color: role === 'client' ? '#000' : '#fff', fontWeight: '600', cursor: 'pointer', transition: '0.3s' }}
              >
                Client Login
              </button>
              <button
                type="button"
                onClick={() => setRole('ca')}
                style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', background: role === 'ca' ? 'var(--primary)' : 'transparent', color: role === 'ca' ? '#000' : '#fff', fontWeight: '600', cursor: 'pointer', transition: '0.3s' }}
              >
                CA Portal
              </button>
            </div>
          )}
        </div>

        <form onSubmit={showOtp ? handleVerifyOtp : handlePasswordSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {!showOtp ? (
            <>
              <AnimatePresence mode="wait">
                {mode === 'signup' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Full Name</label>
                    <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                       <User style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                       <input 
                         type="text" 
                         name="name"
                         value={formData.name}
                         onChange={handleChange}
                         placeholder="John Doe" 
                         style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff', outline: 'none' }}
                       />
                    </div>

                    <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Mobile Number</label>
                    <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                       <Phone style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                       <input 
                         type="tel" 
                         name="mobile"
                         value={formData.mobile}
                         onChange={handleChange}
                         placeholder="+91 9876543210" 
                         style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff', outline: 'none' }}
                       />
                    </div>
                    
                    {role === 'ca' && (
                      <div>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>CA Membership / Firm Registration Number</label>
                        <div style={{ position: 'relative' }}>
                           <Briefcase style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                           <input 
                             type="text" 
                             name="caNumber"
                             value={formData.caNumber}
                             onChange={handleChange}
                             placeholder="e.g. ICAI-123456" 
                             style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff', outline: 'none' }}
                           />
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                   <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                   <input 
                     type="email" 
                     name="email"
                     value={formData.email}
                     onChange={handleChange}
                     placeholder="name@company.com" 
                     style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff', outline: 'none' }}
                   />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Password</label>
                  {mode === 'login' && (
                    <Link to="/forgot-password" style={{ fontSize: '0.8rem', color: 'var(--primary)', textDecoration: 'none' }}>Forgot password?</Link>
                  )}
                </div>
                <div style={{ position: 'relative' }}>
                   <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                   <input 
                     type="password" 
                     name="password"
                     value={formData.password}
                     onChange={handleChange}
                     placeholder="••••••••" 
                     style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff', outline: 'none' }}
                   />
                </div>
              </div>
              
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                 {mode === 'signup' && role === 'ca' && (
                   <div style={{ marginBottom: '0.5rem' }}>
                     <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Verify Account Via</label>
                     <div style={{ display: 'flex', gap: '1rem' }}>
                       <div 
                          onClick={() => setOtpTarget('email')}
                          style={{ flex: 1, padding: '10px', borderRadius: '8px', border: `1px solid ${otpTarget === 'email' ? 'var(--primary)' : 'var(--glass-border)'}`, background: otpTarget === 'email' ? 'rgba(217, 70, 239, 0.1)' : 'rgba(255,255,255,0.03)', color: otpTarget === 'email' ? '#fff' : 'var(--text-muted)', textAlign: 'center', cursor: 'pointer', fontSize: '0.9rem', transition: '0.2s', fontWeight: otpTarget === 'email' ? '700' : '400' }}
                       >
                          Email OTP
                       </div>
                       <div 
                          onClick={() => setOtpTarget('mobile')}
                          style={{ flex: 1, padding: '10px', borderRadius: '8px', border: `1px solid ${otpTarget === 'mobile' ? 'var(--primary)' : 'var(--glass-border)'}`, background: otpTarget === 'mobile' ? 'rgba(217, 70, 239, 0.1)' : 'rgba(255,255,255,0.03)', color: otpTarget === 'mobile' ? '#fff' : 'var(--text-muted)', textAlign: 'center', cursor: 'pointer', fontSize: '0.9rem', transition: '0.2s', fontWeight: otpTarget === 'mobile' ? '700' : '400' }}
                       >
                          Mobile OTP
                       </div>
                     </div>
                   </div>
                 )}
                 <button type="submit" className="btn-primary" style={{ padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                   {mode === 'login' ? 'Login with Password' : 'Create Account'} <ArrowRight size={18} />
                 </button>
                
                {mode === 'login' && (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      <hr style={{ flex: 1, borderColor: 'rgba(255,255,255,0.1)' }} />
                      <span>OR</span>
                      <hr style={{ flex: 1, borderColor: 'rgba(255,255,255,0.1)' }} />
                    </div>
                    
                    <button type="button" onClick={handleSendOtp} className="btn-outline" style={{ padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%' }}>
                      Login with OTP
                    </button>
                  </>
                )}
              </div>

            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div style={{ textAlign: 'center', marginBottom: '1.5rem', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '12px' }}>
                <p style={{ color: '#10B981', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  {mode === 'signup' && role === 'ca' 
                    ? `An OTP has been sent to your ${otpTarget === 'mobile' ? 'mobile number' : 'email'}!` 
                    : 'An OTP has been sent to your email!'}
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>(Please check the browser console for the OTP: F12 / Inspect)</p>
              </div>

              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Enter OTP</label>
              <div style={{ position: 'relative' }}>
                <Key style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                <input 
                  type="text" 
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="123456" 
                  style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff', outline: 'none', fontSize: '1.2rem', letterSpacing: '0.2em' }}
                  maxLength="6"
                />
              </div>
              
              <button type="submit" className="btn-primary" style={{ padding: '14px', marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%' }}>
                Verify & {mode === 'login' ? 'Login' : 'Create'} <CheckCircle size={18} />
              </button>
            </motion.div>
          )}

        </form>

        {!showOtp && (
          <p style={{ textAlign: 'center', marginTop: '2.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {mode === 'login' ? "Don't have an account?" : "Already have an account?"} {' '}
            <span onClick={toggleMode} style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: '600' }}>
              {mode === 'login' ? 'Sign up' : 'Log in'}
            </span>
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default Auth;


