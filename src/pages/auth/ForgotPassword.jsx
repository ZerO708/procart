import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaLock, FaArrowLeft, FaEnvelope } from 'react-icons/fa';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
       navigate('/auth/verify-code');
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
       <div className="max-w-4xl w-full bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden flex flex-col md:flex-row">
          
          {/* Left Side Graphic */}
          <div className="w-full md:w-1/2 bg-gray-50 p-12 flex flex-col items-center justify-center text-center border-r border-gray-100 relative overflow-hidden">
             
             {/* Abstract Graphic */}
             <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-green-100 rounded-full scale-150 opacity-50 blur-2xl"></div>
                <div className="absolute w-32 h-32 bg-green-100 rounded-full right-4 top-0 opacity-80 backdrop-blur-md"></div>
                <div className="absolute w-20 h-20 bg-green-200 rounded-full left-0 bottom-4 opacity-70 backdrop-blur-md"></div>
                
                <div className="relative z-10 w-24 h-24 bg-white rounded-2xl shadow-lg border border-gray-50 flex items-center justify-center text-4xl text-primary">
                   <FaLock />
                   <div className="absolute -bottom-4 flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-green-200"></span>
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      <span className="w-2 h-2 rounded-full bg-green-200"></span>
                   </div>
                </div>
             </div>

             <h2 className="text-2xl font-bold text-gray-800 mb-4 tracking-tight">Reset Your Password</h2>
             <p className="text-sm font-medium text-gray-500 leading-relaxed px-4">
               Don't worry, it happens to the best of us. We'll help you get back into your account in no time.
             </p>

             <div className="mt-8 flex items-center justify-center gap-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><FaEnvelope className="text-primary text-xs" /> Email Verification</span>
                <span className="flex items-center gap-1.5"><FaLock className="text-primary text-xs" /> Secure Reset</span>
             </div>
          </div>

          {/* Right Side Form */}
          <div className="w-full md:w-1/2 p-12 flex flex-col justify-center">
             <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-800 mb-2 tracking-tight">Forgot Password?</h3>
                <p className="text-sm font-medium text-gray-500">No worries, we'll send you a reset code.</p>
             </div>

             <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                   <label className="block text-xs font-bold text-gray-700 mb-2">Email Address</label>
                   <input type="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition shadow-sm text-sm" />
                </div>

                <button type="submit" className="w-full bg-primary hover:bg-green-600 text-white font-bold py-3.5 rounded-lg shadow-md transition flex items-center justify-center gap-2 text-sm">
                   Send Reset Code
                </button>
             </form>

             <div className="mt-8 text-center border-t border-gray-100 pt-8">
                <Link to="/login" className="text-sm font-bold text-gray-500 hover:text-primary transition flex items-center justify-center gap-2 mb-6">
                   <FaArrowLeft className="text-xs" /> Back to Sign In
                </Link>
                <p className="text-xs font-semibold text-gray-400">
                   Remember your password? <Link to="/login" className="text-primary hover:underline">Sign In</Link>
                </p>
             </div>
          </div>

       </div>
    </div>
  );
}
