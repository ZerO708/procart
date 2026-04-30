import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaSearch, FaBox, FaMapMarkerAlt, FaReceipt, FaCheckCircle, FaTruck, FaClock } from 'react-icons/fa';
import ProfileLayout from '../components/ProfileLayout';
import { axiosClient } from '../api/axiosClient';
import { AuthContext } from '../contexts/AuthContext';
import { jwtDecode } from 'jwt-decode';

export default function Orders() {
  const { token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) return;
      try {
        const decoded = jwtDecode(token);
        const { data } = await axiosClient.get(`/orders/user/${decoded.id}`);
        setOrders(data);
        if(data && data.length > 0) setExpandedOrder(data[0].id || data[0]._id);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [token]);

  const getOrderStatus = (order) => {
     if (order.isDelivered) return 'Delivered';
     if (order.isPaid) return 'Processing';
     return 'Pending Payment';
  }

  const renderStatusBadge = (status) => {
     switch(status) {
        case 'Processing':
        case 'Pending Payment':
           return <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"><FaClock /> {status}</span>;
        case 'Delivered':
           return <span className="inline-flex items-center gap-1.5 bg-gray-800 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"><FaCheckCircle /> Delivered</span>;
        case 'On the way':
           return <span className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"><FaTruck /> On the way</span>;
        default:
           return <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">{status}</span>;
     }
  };

  return (
    <ProfileLayout 
       activeTab="orders" 
       pageTitle="My Orders" 
       pageSubtitle="Track and manage your orders"
    >
       <div className="mb-6 flex justify-end relative z-20">
          <Link to="/products" className="text-primary font-bold text-sm hover:text-green-700 transition flex items-center gap-2">
             <FaChevronLeft className="text-xs" /> Continue Shopping
          </Link>
       </div>

       {loading ? (
          <div className="flex justify-center items-center h-64">
             <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
          </div>
       ) : orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
             <FaBox className="text-gray-300 text-5xl mx-auto mb-4" />
             <h3 className="text-xl font-bold text-gray-800 mb-2">No orders found</h3>
             <p className="text-gray-500 text-sm">Looks like you haven't made any orders yet.</p>
          </div>
       ) : (
          <div className="space-y-6">
             {orders.map((order) => {
                const orderId = order.id || order._id;
                const isExpanded = expandedOrder === orderId;
                const status = getOrderStatus(order);
                const orderDate = new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
                const itemsCount = order.cartItems?.length || 0;
                const city = order.shippingAddress?.city || 'N/A';
                const firstItemImg = order.cartItems?.[0]?.product?.imageCover || null;

                return (
                   <div key={orderId} className={`bg-white rounded-xl shadow-sm border ${isExpanded ? 'border-primary' : 'border-gray-100'} overflow-hidden transition-all duration-300`}>
                      
                      {/* Card Header */}
                      <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer" onClick={() => setExpandedOrder(isExpanded ? null : orderId)}>
                         <div className="flex items-start gap-4">
                            <div className="w-14 h-14 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center p-2 flex-shrink-0 relative overflow-hidden">
                               {firstItemImg ? (
                                  <img src={firstItemImg} alt="Order item" className="w-full h-full object-contain rounded-md relative z-10 mix-blend-multiply" />
                               ) : (
                                  <FaBox className="text-gray-300 text-2xl relative z-10" />
                               )}
                               {itemsCount > 1 && (
                                  <div className="absolute -top-1 -right-1 bg-gray-800 text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full font-bold z-20">{itemsCount}</div>
                               )}
                            </div>

                            <div>
                               <div className="mb-2">{renderStatusBadge(status)}</div>
                               <h3 className="font-black text-gray-800 text-lg mb-1">#{orderId.toString().slice(-6).toUpperCase()}</h3>
                               <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                                  <span>{orderDate}</span>
                                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                  <span>{itemsCount} items</span>
                                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                  <span>{city}</span>
                               </div>
                            </div>
                         </div>

                         <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
                            <div className="font-black text-gray-800 text-xl">
                               {order.totalOrderPrice?.toLocaleString()} <span className="text-xs text-gray-400 font-semibold ml-1 uppercase">EGP</span>
                            </div>
                            <button className={`px-5 py-2.5 rounded-lg text-sm font-bold transition ${isExpanded ? 'bg-green-50 text-primary border border-green-100' : 'bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-100'}`}>
                               {isExpanded ? 'Hide Details' : 'Details'}
                            </button>
                         </div>
                      </div>

                      {/* Expanded Details */}
                      {isExpanded && (
                         <div className="border-t border-gray-100 p-6 bg-gray-50/30">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                               
                               {/* Order Items */}
                               <div className="lg:col-span-2">
                                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                     <FaBox /> Order items
                                  </h4>
                                  
                                  <div className="space-y-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                     {order.cartItems && order.cartItems.length > 0 ? order.cartItems.map((item, idx) => (
                                        <div key={item._id || idx} className="flex items-center gap-4 py-2 border-b border-gray-50 last:border-0 last:pb-0">
                                           <div className="w-12 h-12 bg-gray-50 rounded-md border border-gray-100 p-1 flex-shrink-0">
                                              <img src={item.product?.imageCover} alt={item.product?.title} className="w-full h-full object-contain mix-blend-multiply" />
                                           </div>
                                           <div>
                                              <h5 className="font-bold text-gray-800 text-sm line-clamp-1">{item.product?.title}</h5>
                                              <p className="text-xs font-semibold text-gray-400">{item.count} &times; {item.price} EGP</p>
                                           </div>
                                           <div className="ml-auto font-bold text-gray-800 text-sm whitespace-nowrap">
                                              {(item.count * item.price).toLocaleString()} <span className="text-[10px] text-gray-400">EGP</span>
                                           </div>
                                        </div>
                                     )) : (
                                        <p className="text-sm text-gray-500 font-medium py-2">Items detail currently unavailable...</p>
                                     )}
                                  </div>

                                  <div className="mt-8">
                                     <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                        <FaMapMarkerAlt /> Delivery Address
                                     </h4>
                                     <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm text-sm text-gray-600 font-medium whitespace-pre-line leading-relaxed">
                                        {order.shippingAddress?.details || 'Address not provided'}<br/>
                                        {order.shippingAddress?.city}{order.shippingAddress?.phone ? ` • ${order.shippingAddress.phone}` : ''}
                                     </div>
                                  </div>
                               </div>

                               {/* Order Summary */}
                               <div>
                                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                     <FaReceipt /> Order Summary
                                  </h4>
                                  <div className="bg-orange-50 border border-orange-100 rounded-xl p-6 shadow-sm">
                                     <div className="space-y-3 mb-6 border-b border-orange-200/50 pb-6 text-sm font-semibold">
                                        <div className="flex justify-between text-gray-600">
                                           <span>Subtotal</span>
                                           <span className="text-gray-800 font-bold">{order.totalOrderPrice?.toLocaleString()} EGP</span>
                                        </div>
                                        <div className="flex justify-between text-gray-600">
                                           <span>Shipping</span>
                                           <span className="text-orange-600 font-bold uppercase tracking-wider text-xs">Free</span>
                                        </div>
                                     </div>
                                     <div className="flex justify-between items-center">
                                        <span className="text-sm font-bold text-gray-800">Total</span>
                                        <span className="text-xl font-black text-gray-900">{order.totalOrderPrice?.toLocaleString()} EGP</span>
                                     </div>
                                  </div>
                               </div>

                            </div>
                         </div>
                      )}
                   </div>
                );
             })}
          </div>
       )}
    </ProfileLayout>
  );
}
