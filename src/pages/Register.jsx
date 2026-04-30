import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { axiosClient } from '../api/axiosClient';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaGoogle, FaFacebookF, FaShoppingCart, FaStar, FaShippingFast, FaCheckCircle, FaShieldAlt } from 'react-icons/fa';

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMSG, setErrorMSG] = useState('');

  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required').min(3).max(20),
    email: Yup.string().required('Email is required').email('Invalid email'),
    password: Yup.string().required('Password is required').matches(/^[A-Z][a-zA-Z0-9]{5,10}$/, 'Password must start with uppercase letter'),
    rePassword: Yup.string().required('Confirm Password is required').oneOf([Yup.ref('password')], 'Passwords must match'),
    phone: Yup.string().required('Phone is required').matches(/^01[0125][0-9]{8}$/, 'Valid Egyptian phone number required')
  });

  const formik = useFormik({
    initialValues: {
      name: '', email: '', password: '', rePassword: '', phone: ''
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setErrorMSG('');
      try {
        const { data } = await axiosClient.post('/auth/signup', values);
        if (data.message === 'success') {
          toast.success('Account created successfully');
          navigate('/login');
        }
      } catch (err) {
        setErrorMSG(err.response?.data?.message || 'Failed to register');
      } finally {
        setLoading(false);
      }
    }
  });

  return (
    <div className="flex flex-col lg:flex-row min-h-[70vh] items-center max-w-6xl mx-auto gap-12 py-12">
      {/* Left Design Side */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8">
         <div className="flex items-center gap-2 mb-6">
             <FaShoppingCart className="text-primary text-3xl" />
             <span className="text-3xl font-bold text-gray-800">FreshCart</span>
         </div>
         <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Welcome to <span className="text-primary">FreshCart</span>
         </h2>
         <p className="text-gray-500 mb-8">
            Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
         </p>

         <div className="space-y-6 mb-8">
            <div className="flex gap-4">
               <div className="text-primary bg-green-100 p-3 rounded-full h-fit"><FaCheckCircle /></div>
               <div>
                   <h3 className="font-bold text-gray-800">Premium Quality</h3>
                   <p className="text-gray-500 text-sm">Premium quality products sourced from trusted suppliers.</p>
               </div>
            </div>
            <div className="flex gap-4">
               <div className="text-primary bg-green-100 p-3 rounded-full h-fit"><FaShippingFast /></div>
               <div>
                   <h3 className="font-bold text-gray-800">Fast Delivery</h3>
                   <p className="text-gray-500 text-sm">Same-day delivery available in most areas</p>
               </div>
            </div>
            <div className="flex gap-4">
               <div className="text-primary bg-green-100 p-3 rounded-full h-fit"><FaShieldAlt /></div>
               <div>
                   <h3 className="font-bold text-gray-800">Secure Shopping</h3>
                   <p className="text-gray-500 text-sm">Your data and payments are completely secure</p>
               </div>
            </div>
         </div>

         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative">
            <div className="flex gap-3 items-center mb-3">
                <div className="w-10 h-10 rounded-full bg-pink-200 overflow-hidden">
                   <img src="https://ui-avatars.com/api/?name=Sarah+Johnson&background=fbcfe8" alt="Sarah" />
                </div>
                <div>
                   <h4 className="font-bold text-sm text-gray-800">Sarah Johnson</h4>
                   <div className="flex text-yellow-400 text-xs"><FaStar/><FaStar/><FaStar/><FaStar/><FaStar/></div>
                </div>
            </div>
            <p className="text-sm text-gray-600 italic">
               "FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"
            </p>
         </div>
      </div>

      {/* Right Form Side */}
      <div className="w-full lg:w-1/2 max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-2">Create Your Account</h2>
          <p className="text-gray-500 text-sm">Start your fresh journey with us today</p>
        </div>

        <div className="flex gap-3 mb-6">
          <button className="w-1/2 flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-md text-sm font-semibold hover:bg-gray-50 transition">
            <FaGoogle className="text-red-500" /> Google
          </button>
          <button className="w-1/2 flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-md text-sm font-semibold hover:bg-gray-50 transition">
            <FaFacebookF className="text-blue-600" /> Facebook
          </button>
        </div>

        <div className="relative flex items-center justify-center mb-6">
          <div className="absolute border-t border-gray-300 w-full"></div>
          <span className="bg-white px-3 relative text-xs text-gray-400 lowercase tracking-wide">or</span>
        </div>

        {errorMSG && <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm text-center">{errorMSG}</div>}
        <form onSubmit={formik.handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1 text-xs font-semibold text-gray-600">Name*</label>
            <input type="text" name="name" className="w-full form-input p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-primary focus:border-primary focus:bg-white text-sm transition" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.name} />
            {formik.errors.name && formik.touched.name && <p className="text-red-500 text-xs mt-1">{formik.errors.name}</p>}
          </div>
          <div className="mb-4">
            <label className="block mb-1 text-xs font-semibold text-gray-600">Email*</label>
            <input type="email" name="email" className="w-full form-input p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-primary focus:border-primary focus:bg-white text-sm transition" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.email} />
            {formik.errors.email && formik.touched.email && <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>}
          </div>
          <div className="mb-4">
            <label className="block mb-1 text-xs font-semibold text-gray-600">Password*</label>
            <input type="password" name="password" className="w-full form-input p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-primary focus:border-primary focus:bg-white text-sm transition" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.password} />
            {formik.errors.password && formik.touched.password && <p className="text-red-500 text-xs mt-1">{formik.errors.password}</p>}
            <p className="text-[10px] text-gray-400 mt-1">Must be at least 6 characters with uppercase letter</p>
          </div>
          <div className="mb-4">
            <label className="block mb-1 text-xs font-semibold text-gray-600">Confirm Password*</label>
            <input type="password" name="rePassword" className="w-full form-input p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-primary focus:border-primary focus:bg-white text-sm transition" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.rePassword} />
            {formik.errors.rePassword && formik.touched.rePassword && <p className="text-red-500 text-xs mt-1">{formik.errors.rePassword}</p>}
          </div>
          <div className="mb-6">
            <label className="block mb-1 text-xs font-semibold text-gray-600">Phone Number*</label>
            <input type="tel" name="phone" placeholder="+20 100 000 0000" className="w-full form-input p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-primary focus:border-primary focus:bg-white text-sm transition" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.phone} />
            {formik.errors.phone && formik.touched.phone && <p className="text-red-500 text-xs mt-1">{formik.errors.phone}</p>}
          </div>
          
          <div className="mb-6 flex items-start gap-2">
            <input type="checkbox" id="terms" className="rounded text-primary focus:ring-primary mt-1" required />
            <label htmlFor="terms" className="text-xs text-gray-600 leading-tight">
               I agree to the <span className="text-primary font-medium cursor-pointer">Terms of Service</span> and <span className="text-primary font-medium cursor-pointer">Privacy Policy</span>
            </label>
          </div>
          <button type="submit" disabled={loading || !formik.isValid || !formik.dirty} className="w-full bg-primary hover:bg-green-600 disabled:opacity-50 text-white font-bold py-3 rounded-md transition-colors shadow-sm">
            {loading ? 'Creating...' : 'Create My Account'}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-600">
          Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
