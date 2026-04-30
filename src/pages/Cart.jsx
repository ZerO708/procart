import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import { AuthContext } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaBoxOpen, FaArrowRight, FaTruck, FaLock, FaTag, FaCheckCircle, FaBolt, FaShieldAlt } from 'react-icons/fa';

export default function Cart() {
  const { cart, guestCart, updateProductQuantity, removeProductFromCart, clearCart } = useContext(CartContext);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const displayCartItems = token ? cart?.products : guestCart;
  const isCartEmpty = !displayCartItems || displayCartItems.length === 0;
  const totalCartPrice = token ? cart?.totalCartPrice : guestCart.reduce((sum, item) => sum + (item.price * item.count), 0);
  const itemsCount = displayCartItems?.length || 0;

  if (isCartEmpty) {
    return (
      <div className="bg-white min-h-[70vh] flex flex-col items-center justify-center p-6">
         <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-4xl text-gray-300 mb-6 shadow-sm border border-gray-100">
            <FaBoxOpen />
         </div>
         <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
         <p className="text-gray-500 mb-8 text-center text-sm font-medium leading-relaxed max-w-sm">
            Looks like you haven't added anything to your cart yet.<br/>Start exploring our products!
         </p>
         <button onClick={() => navigate('/products')} className="bg-primary hover:bg-green-600 text-white font-bold py-3.5 px-8 rounded-lg shadow-md transition flex items-center gap-2 mb-12">
            Start Shopping <FaArrowRight className="text-xs" />
         </button>

         <div className="text-center">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-4">Popular Categories</p>
            <div className="flex flex-wrap justify-center gap-3">
               <Link to="/products?category=electronics" className="text-xs font-semibold text-gray-500 bg-gray-50 hover:bg-green-50 hover:text-primary px-4 py-2 rounded-full transition border border-gray-100">Electronics</Link>
               <Link to="/products?category=fashion" className="text-xs font-semibold text-gray-500 bg-gray-50 hover:bg-green-50 hover:text-primary px-4 py-2 rounded-full transition border border-gray-100">Fashion</Link>
               <Link to="/products?category=home" className="text-xs font-semibold text-gray-500 bg-gray-50 hover:bg-green-50 hover:text-primary px-4 py-2 rounded-full transition border border-gray-100">Home</Link>
               <Link to="/products?category=beauty" className="text-xs font-semibold text-gray-500 bg-gray-50 hover:bg-green-50 hover:text-primary px-4 py-2 rounded-full transition border border-gray-100">Beauty</Link>
            </div>
         </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-16 pt-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Breadcrumb */}
        <div className="text-xs font-semibold tracking-wide mb-6 flex gap-2 text-gray-400 uppercase">
           <Link to="/" className="hover:text-primary transition">Home</Link>
           <span>/</span>
           <span className="text-gray-800">Shopping Cart</span>
        </div>

        <div className="flex items-center gap-4 mb-2">
           <div className="w-12 h-12 bg-green-100 text-primary rounded-xl flex items-center justify-center text-xl shadow-sm border border-green-200">
             <FaShoppingCart />
           </div>
           <div>
             <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Shopping Cart</h1>
           </div>
        </div>
        <p className="text-sm font-medium text-gray-500 mb-8 ml-1">You have <strong className="text-primary">{itemsCount} items</strong> in your cart</p>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
           
           {/* Left: Cart Items */}
           <div className="w-full lg:w-2/3 flex flex-col gap-4">
              {displayCartItems.map(item => (
                 <div key={item._id || item.product?.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-5 items-center relative overflow-hidden group">
                    <div className="w-24 h-24 bg-gray-50 rounded-lg p-2 border border-gray-100 flex-shrink-0 flex items-center justify-center">
                       <img src={item.product?.imageCover || item.product?.image || 'https://placehold.co/100'} alt={item.product?.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                    </div>
                    
                    <div className="flex-1 w-full text-center sm:text-left">
                       <Link to={`/products/${item.product?._id || item.product?.id}`} className="text-lg font-bold text-gray-800 hover:text-primary transition mb-1 inline-block line-clamp-1">{item.product?.title}</Link>
                       <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                          <span className="bg-green-50 text-primary px-2 py-0.5 rounded-sm">{item.product?.category?.name || 'Category'}</span>
                          <span>-</span>
                          <span>SKU: {item.product?.id?.slice(-6).toUpperCase() || '5CA0AD'}</span>
                       </div>
                       <div className="font-bold text-gray-800 text-sm mb-4">
                          <span className="text-primary text-base">{item.price} EGP</span> <span className="text-xs text-gray-400 font-medium lowercase">per unit</span>
                       </div>
                       
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 mb-2 sm:mb-0">
                             <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                                <button onClick={() => updateProductQuantity(item.product?._id || item.product?.id, item.count - 1)} className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-primary hover:bg-green-50 transition rounded-l-lg font-bold">-</button>
                                <span className="w-8 text-center font-bold text-sm text-gray-800 bg-white h-9 flex items-center justify-center border-x border-gray-200">{item.count}</span>
                                <button onClick={() => updateProductQuantity(item.product?._id || item.product?.id, item.count + 1)} className="w-9 h-9 flex items-center justify-center text-white bg-primary hover:bg-green-600 transition rounded-r-lg font-bold">+</button>
                             </div>
                          </div>
                       </div>
                    </div>
                    
                    <div className="flex flex-row sm:flex-col items-center justify-between w-full sm:w-auto h-full gap-4 mt-4 sm:mt-0">
                       <div className="text-right">
                          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Total</div>
                          <div className="text-xl font-black text-gray-800">{(item.price * item.count).toFixed(0)} <span className="text-xs text-gray-500 font-bold ml-0.5">EGP</span></div>
                       </div>
                       <button onClick={() => removeProductFromCart(item.product?._id || item.product?.id)} className="w-10 h-10 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-lg flex items-center justify-center transition sm:ml-auto shadow-sm border border-red-100 hover:border-transparent">
                          <FaTrash className="text-sm" />
                       </button>
                    </div>

                    <div className="absolute top-4 left-4 bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                       <FaCheckCircle className="text-[8px]" /> In Stock
                    </div>
                 </div>
              ))}

              <div className="flex justify-between items-center mt-4">
                 <Link to="/products" className="text-sm font-semibold text-primary hover:text-green-700 transition flex items-center gap-2">
                    &larr; Continue Shopping
                 </Link>
                 <button onClick={clearCart} className="text-sm font-bold text-gray-400 hover:text-red-500 transition flex items-center gap-2">
                    <FaTrash className="text-xs" /> Clear all items
                 </button>
              </div>
           </div>

           {/* Right: Order Summary */}
           <div className="w-full lg:w-1/3">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
                 {/* Header */}
                 <div className="bg-primary p-5 text-white">
                    <h3 className="text-lg font-bold flex items-center gap-2 mb-1"><FaLock className="opacity-80 text-sm" /> Order Summary</h3>
                    <p className="text-green-100 text-xs font-medium">{itemsCount} items in your cart</p>
                 </div>

                 <div className="p-6">
                    {/* Free Shipping Alert */}
                    <div className="bg-green-50 border border-green-100 rounded-lg p-4 mb-6 flex gap-3 text-sm">
                       <div className="text-primary mt-0.5"><FaTruck /></div>
                       <div>
                          <p className="font-bold text-gray-800 mb-0.5">Free Shipping!</p>
                          <p className="text-xs text-gray-500">You qualify for free delivery</p>
                       </div>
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
                    <div className="flex justify-between items-center mb-8">
                       <span className="text-lg font-bold text-gray-800">Total</span>
                       <span className="text-2xl font-black text-gray-900">{totalCartPrice.toFixed(0)} <span className="text-sm opacity-60">EGP</span></span>
                    </div>

                    {/* Promo */}
                    <button className="w-full bg-gray-50 hover:bg-gray-100 border border-dashed border-gray-300 rounded-lg py-3.5 mb-4 text-xs font-bold text-gray-500 transition flex items-center justify-center gap-2">
                       <FaTag /> Apply Promo Code
                    </button>

                    {/* Action */}
                    <button onClick={() => navigate(token ? '/checkout' : '/login?redirect=checkout')} className="w-full bg-primary hover:bg-green-600 text-white font-bold py-3.5 rounded-lg shadow-sm transition flex items-center justify-center gap-2 mb-6">
                       <FaLock className="opacity-80 text-sm" /> Secure Checkout
                    </button>

                    {/* Safe indicators */}
                    <div className="flex justify-center items-center gap-6 text-[10px] font-bold text-gray-400">
                       <span className="flex items-center gap-1.5"><FaShieldAlt className="text-primary text-xs" /> Secure Payment</span>
                       <span className="flex items-center gap-1.5"><FaBolt className="text-primary text-xs" /> Fast Delivery</span>
                    </div>

                    <div className="text-center mt-6">
                       <Link to="/products" className="text-xs font-semibold text-gray-400 hover:text-primary transition">
                          &larr; Continue Shopping
                       </Link>
                    </div>
                 </div>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
}
