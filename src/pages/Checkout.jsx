import React, { useContext, useState } from 'react';
import { CartContext } from '../contexts/CartContext';
import { AuthContext } from '../contexts/AuthContext';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { FaReceipt, FaArrowLeft, FaInfoCircle, FaMapMarkerAlt, FaCity, FaPhoneAlt, FaMoneyBillWave, FaCreditCard, FaLock, FaCheckCircle, FaShieldAlt, FaBolt, FaUndo } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { cart } = useContext(CartContext);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState({
     city: '',
     street: '',
     phone: ''
  });

  const cartItems = cart?.products || [];
  const isCartEmpty = cartItems.length === 0;
  const totalCartPrice = cart?.totalCartPrice || 0;

  if (!token) {
    return <Navigate to="/login?redirect=checkout" />;
  }

  if (isCartEmpty) {
    return <Navigate to="/cart" />;
  }

  const handlePlaceOrder = (e) => {
     e.preventDefault();
     if(!shippingAddress.city || !shippingAddress.street || !shippingAddress.phone) {
        toast.error('Please fill in all shipping details');
        return;
     }
     toast.success('Order placed successfully! Redirecting...');
     setTimeout(() => {
        navigate('/');
     }, 2000);
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-16 pt-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Breadcrumbs */}
        <div className="text-xs font-semibold tracking-wide mb-6 flex gap-2 text-gray-400 uppercase">
           <Link to="/" className="hover:text-primary transition">Home</Link>
           <span>/</span>
           <Link to="/cart" className="hover:text-primary transition">Cart</Link>
           <span>/</span>
           <span className="text-gray-800">Checkout</span>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 text-primary rounded-xl flex items-center justify-center text-xl shadow-sm border border-green-200">
                <FaReceipt />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800 tracking-tight mb-1">Complete Your Order</h1>
                <p className="text-gray-500 font-medium text-sm">Review your items and complete your purchase</p>
              </div>
           </div>
           <Link to="/cart" className="text-primary font-bold text-sm hover:text-green-700 transition flex items-center gap-2">
              <FaArrowLeft className="text-xs" /> Back to Cart
           </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
           
           {/* Left Form */}
           <div className="w-full lg:w-2/3 flex flex-col gap-6">
              
              {/* Shipping Box */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                 <div className="bg-primary px-6 py-4 text-white">
                    <h3 className="font-bold flex items-center gap-2"><FaMapMarkerAlt /> Shipping Address</h3>
                    <p className="text-green-50 text-[11px] font-medium mt-1">Where should we deliver your order?</p>
                 </div>
                 <div className="p-6">
                    {/* Info Alert */}
                    <div className="bg-blue-50 border border-blue-100 text-blue-600 p-4 rounded-lg flex gap-3 text-sm mb-6">
                       <FaInfoCircle className="mt-0.5 text-lg flex-shrink-0" />
                       <div>
                          <p className="font-bold mb-0.5 text-blue-800">Delivery Information</p>
                          <p className="text-xs opacity-80">Please ensure your address is accurate for smooth delivery.</p>
                       </div>
                    </div>

                    <div className="space-y-5">
                       <div>
                          <label className="block text-xs font-bold text-gray-700 mb-2">City <span className="text-red-500">*</span></label>
                          <div className="relative">
                             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                <FaCity />
                             </div>
                             <input type="text" placeholder="e.g. Cairo, Alexandria, Giza" value={shippingAddress.city} onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition shadow-sm text-sm" />
                          </div>
                       </div>
                       
                       <div>
                          <label className="block text-xs font-bold text-gray-700 mb-2">Street Address <span className="text-red-500">*</span></label>
                          <div className="relative">
                             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                <FaMapMarkerAlt />
                             </div>
                             <input type="text" placeholder="Street name, building number, floor, apartment..." value={shippingAddress.street} onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition shadow-sm text-sm" />
                          </div>
                       </div>

                       <div>
                          <div className="flex justify-between items-end mb-2">
                             <label className="block text-xs font-bold text-gray-700">Phone Number <span className="text-red-500">*</span></label>
                             <span className="text-[10px] font-semibold text-gray-400 uppercase">Egyptian numbers only</span>
                          </div>
                          <div className="relative">
                             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                <FaPhoneAlt />
                             </div>
                             <input type="tel" placeholder="01xxxxxxxxx" value={shippingAddress.phone} onChange={(e) => setShippingAddress({...shippingAddress, phone: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition shadow-sm text-sm" />
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Payment Box */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                 <div className="bg-primary px-6 py-4 text-white">
                    <h3 className="font-bold flex items-center gap-2"><FaMoneyBillWave /> Payment Method</h3>
                    <p className="text-green-50 text-[11px] font-medium mt-1">Choose how you'd like to pay</p>
                 </div>
                 
                 <div className="p-6">
                    <div className="space-y-4 mb-6">
                       {/* COD Option selected */}
                       <div className="border border-primary bg-green-50 p-4 rounded-xl flex items-center justify-between cursor-pointer shadow-sm relative overflow-hidden">
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white text-xl shadow-sm">
                                <FaMoneyBillWave />
                             </div>
                             <div>
                                <h4 className="font-bold text-gray-800 tracking-tight">Cash on Delivery</h4>
                                <p className="text-[11px] font-semibold text-gray-500 mt-0.5">Pay when your order arrives at your doorstep</p>
                             </div>
                          </div>
                          <FaCheckCircle className="text-primary text-xl" />
                       </div>

                       {/* Online Option disabled conceptually */}
                       <div className="border border-gray-200 bg-gray-50/50 p-4 rounded-xl flex items-center justify-between cursor-not-allowed opacity-60">
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-xl shadow-sm">
                                <FaCreditCard />
                             </div>
                             <div>
                                <div className="flex items-center gap-3">
                                   <h4 className="font-bold text-gray-500 tracking-tight">Pay Online</h4>
                                </div>
                                <p className="text-[11px] font-semibold text-gray-400 mt-0.5">Secure payment with Credit/Debit Card via Stripe</p>
                                <div className="flex gap-1 mt-1 text-gray-400">
                                   <div className="w-5 max-h-5 flex items-center"><FaCreditCard/></div>
                                </div>
                             </div>
                          </div>
                          <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                       </div>
                    </div>

                    <div className="bg-green-50 border border-green-100 rounded-lg p-4 flex gap-3 text-sm items-center">
                       <FaShieldAlt className="text-primary text-2xl flex-shrink-0" />
                       <div>
                          <p className="font-bold mb-0.5 text-gray-800 text-xs">Secure & Encrypted</p>
                          <p className="text-[10px] text-gray-500 font-medium">Your payment info is protected with 256-bit SSL encryption</p>
                       </div>
                    </div>

                 </div>
              </div>
           </div>

           {/* Right Summary */}
           <div className="w-full lg:w-1/3">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
                 <div className="bg-primary px-5 py-4 text-white">
                    <h3 className="font-bold flex items-center gap-2 text-sm"><FaReceipt className="opacity-80" /> Order Summary</h3>
                    <p className="text-green-100 text-[10px] font-medium mt-1">{cartItems.length} items</p>
                 </div>

                 <div className="p-6">
                    {/* Mini Item List */}
                    <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 scrollbar-hide">
                       {cartItems.map((item, index) => (
                          <div key={index} className="flex gap-3 text-sm items-center border-b border-gray-50 pb-4">
                             <div className="w-12 h-12 bg-gray-50 border border-gray-100 p-1 flex-shrink-0 rounded-md">
                                <img src={item.product?.imageCover || item.product?.image || 'https://placehold.co/50'} alt={item.product?.title} className="w-full h-full object-contain mix-blend-multiply" />
                             </div>
                             <div className="flex-1 overflow-hidden">
                                <h4 className="font-bold text-gray-800 text-xs truncate">{item.product?.title}</h4>
                                <p className="text-[10px] text-gray-400">{item.count} &times; {item.price} EGP</p>
                             </div>
                             <div className="font-bold text-gray-800 text-xs text-right">
                                {(item.count * item.price).toFixed(0)}
                             </div>
                          </div>
                       ))}
                    </div>

                    {/* Breakdown */}
                    <div className="space-y-3 mb-6 border-b border-gray-100 pb-6 text-sm font-semibold">
                       <div className="flex justify-between text-gray-500">
                          <span>Subtotal</span>
                          <span className="text-gray-800 font-bold">{totalCartPrice.toFixed(0)} EGP</span>
                       </div>
                       <div className="flex justify-between text-gray-500">
                          <span>Shipping</span>
                          <span className="text-primary font-bold uppercase tracking-wider text-xs">Free</span>
                       </div>
                    </div>

                    {/* Total */}
                    <div className="flex justify-between items-center mb-6">
                       <span className="text-lg font-bold text-gray-800">Total</span>
                       <span className="text-2xl font-black text-primary">{totalCartPrice.toFixed(0)} <span className="text-sm opacity-60">EGP</span></span>
                    </div>

                    {/* Action */}
                    <button onClick={handlePlaceOrder} className="w-full bg-primary hover:bg-green-600 text-white font-bold py-3.5 rounded-lg shadow-sm transition flex items-center justify-center gap-2 mb-6">
                       <FaLock className="opacity-80 text-sm" /> Place Order
                    </button>

                    {/* Safe indicators */}
                    <div className="flex justify-center items-center gap-4 text-[9px] uppercase tracking-wider font-bold text-gray-400">
                       <span className="flex items-center gap-1"><FaShieldAlt className="text-primary" /> Secure</span>
                       <span className="flex items-center gap-1"><FaBolt className="text-primary" /> Fast Delivery</span>
                       <span className="flex items-center gap-1"><FaUndo className="text-primary" /> Easy Returns</span>
                    </div>
                 </div>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
}
