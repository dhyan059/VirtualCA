import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowLeft, ArrowRight, Key, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter your email address.");
      return;
    }
    const fakeOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(fakeOtp);
    setShowOtp(true);
    console.log(`%c[AUTH OTP] Password Reset OTP for ${email} is: ${fakeOtp}`, 'color: #F59E0B; font-weight: bold; font-size: 14px; background: rgba(245, 158, 11, 0.1); padding: 4px 8px; border-radius: 4px;');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpInput === generatedOtp) {
      setIsSuccess(true);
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
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel" 
        style={{ width: '100%', maxWidth: '450px', padding: '3rem', position: 'relative', zIndex: 1, textAlign: 'center' }}
      >
        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div style={{ width: '64px', height: '64px', background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <CheckCircle size={32} />
              </div>
              <h2 style={{ fontFamily: 'var(--heading-font)', fontSize: '2rem', marginBottom: '0.75rem' }}>Password Reset</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Your password has been reset successfully. You can now login with your new credentials.
              </p>
              <button onClick={() => navigate('/login')} className="btn-primary" style={{ padding: '14px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                Go to Login <ArrowRight size={18} />
              </button>
            </motion.div>
          ) : (
            <motion.div key="form">
              <div style={{ marginBottom: '2.5rem' }}>
                <div style={{ width: '64px', height: '64px', background: 'rgba(217, 70, 239, 0.1)', color: 'var(--primary)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                  <Mail size={32} />
                </div>
                <h2 style={{ fontFamily: 'var(--heading-font)', fontSize: '2rem', marginBottom: '0.75rem' }}>Reset Password</h2>
                <p style={{ color: 'var(--text-muted)' }}>
                  {!showOtp ? "Enter the email address associated with your account to receive an OTP." : "Please enter the OTP sent to your browser console to reset your password."}
                </p>
              </div>

              <form onSubmit={showOtp ? handleVerifyOtp : handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>
                
                {!showOtp ? (
                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Email Address</label>
                    <div style={{ position: 'relative' }}>
                       <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                       <input 
                         type="email" 
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                         placeholder="name@company.com" 
                         style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '12px 12px 12px 3rem', borderRadius: '12px', color: '#fff', outline: 'none' }}
                       />
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                  >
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
                  </motion.div>
                )}

                <button type="submit" className="btn-primary" style={{ padding: '14px', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                  {!showOtp ? (
                    <>Send OTP <ArrowRight size={18} /></>
                  ) : (
                    <>Verify OTP <CheckCircle size={18} /></>
                  )}
                </button>
              </form>

              {!showOtp && (
                <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '2.5rem', color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>
                  <ArrowLeft size={16} /> Back to Sign In
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
