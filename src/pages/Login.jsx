import React, { useState, useContext } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { axiosClient } from '../api/axiosClient';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AuthContext } from '../contexts/AuthContext';
import { FaGoogle, FaFacebookF, FaShoppingCart } from 'react-icons/fa';

export default function Login() {
  const navigate = useNavigate();
  const { setToken } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [errorMSG, setErrorMSG] = useState('');

  const validationSchema = Yup.object({
    email: Yup.string().required('Email is required').email('Invalid email'),
    password: Yup.string().required('Password is required')
  });

  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setErrorMSG('');
      try {
        const { data } = await axiosClient.post('/auth/signin', values);
        if (data.message === 'success') {
          localStorage.setItem('token', data.token);
          setToken(data.token);
          toast.success('Welcome back!');
          navigate('/');
        }
      } catch (err) {
        setErrorMSG(err.response?.data?.message || 'Failed to login');
      } finally {
        setLoading(false);
      }
    }
  });

  return (
    <div className="flex flex-col lg:flex-row min-h-[70vh] items-center max-w-6xl mx-auto gap-12 py-12">
      {/* Left Design Side */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center text-center p-8">
         {/* Placeholder for the vegetable cart image */}
         <div className="flex flex-col justify-center items-center h-full max-w-sm mx-auto mt-4">
             <img src="https://storage.googleapis.com/uxpilot-auth.appspot.com/2e5810ff3e-e750761ebcd4ae5907db.png" alt="Cart Placeholder" className="w-full object-contain mix-blend-multiply drop-shadow-xl hover:scale-105 transition-transform duration-500 mb-6" />
             <h2 className="text-2xl font-bold text-gray-800 mb-2">FreshCart</h2>
             <p className="text-gray-500 text-sm">
                Get your groceries delivered to your doorstep. Fresh, fast, and secure.
             </p>
         </div>
      </div>

      {/* Right Form Side */}
      <div className="w-full lg:w-1/2 max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-2 mb-4">
             <FaShoppingCart className="text-primary text-2xl" />
             <span className="text-2xl font-bold text-gray-800">FreshCart</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
          <p className="text-gray-500 text-sm">Sign in to continue your fresh shopping experience</p>
        </div>

        <div className="flex flex-col gap-3 mb-6">
          <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2.5 rounded-md text-sm font-semibold hover:bg-gray-50 transition">
            <FaGoogle className="text-red-500" /> Continue with Google
          </button>
          <button className="w-full flex items-center justify-center gap-2 border border-blue-600 text-blue-600 py-2.5 rounded-md text-sm font-semibold hover:bg-blue-50 transition">
            <FaFacebookF /> Continue with Facebook
          </button>
        </div>

        <div className="relative flex items-center justify-center mb-6">
          <div className="absolute border-t border-gray-300 w-full"></div>
          <span className="bg-white px-3 relative text-xs text-gray-400 uppercase tracking-wide">Or continue with email</span>
        </div>

        {errorMSG && <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm text-center">{errorMSG}</div>}
        <form onSubmit={formik.handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1 text-xs font-semibold text-gray-600 uppercase tracking-wide">Email Address</label>
            <input type="email" name="email" placeholder="Enter your email" className="w-full form-input p-3 bg-gray-50 border border-gray-200 rounded-md focus:ring-primary focus:border-primary focus:bg-white transition" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.email} />
            {formik.errors.email && formik.touched.email && <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>}
          </div>
          <div className="mb-6">
            <div className="flex justify-between items-center mb-1">
               <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide">Password</label>
               <Link to="/auth/forgot-password" className="text-xs text-primary font-medium hover:underline">Forgot Password?</Link>
            </div>
            <input type="password" name="password" placeholder="Enter your password" className="w-full form-input p-3 bg-gray-50 border border-gray-200 rounded-md focus:ring-primary focus:border-primary focus:bg-white transition" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.password} />
            {formik.errors.password && formik.touched.password && <p className="text-red-500 text-xs mt-1">{formik.errors.password}</p>}
          </div>
          <div className="mb-6 flex items-center gap-2">
            <input type="checkbox" id="keep" className="rounded text-primary focus:ring-primary" />
            <label htmlFor="keep" className="text-sm text-gray-600">Keep me signed in</label>
          </div>
          <button type="submit" disabled={loading || !formik.isValid || !formik.dirty} className="w-full bg-primary hover:bg-green-600 disabled:opacity-50 text-white font-bold py-3 rounded-md transition-colors shadow-md hover:shadow-lg">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-600">
          New to FreshCart? <Link to="/register" className="text-primary font-bold hover:underline">Create an account</Link>
        </p>
        <div className="flex justify-center flex-wrap gap-4 mt-6 pt-6 border-t border-gray-100 text-xs text-gray-500 font-medium">
          <span>🔒 SSL Secured</span>
          <span>👥 10K+ Users</span>
          <span>⭐ 4.9 Rating</span>
        </div>
      </div>
    </div>
  );
}
