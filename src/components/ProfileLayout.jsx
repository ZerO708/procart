import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Link, Navigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaCog, FaChevronRight, FaRegListAlt } from 'react-icons/fa';

export default function ProfileLayout({ children, activeTab, pageTitle, pageSubtitle }) {
  const { token } = useContext(AuthContext);

  if (!token) {
    return <Navigate to={`/login?redirect=profile/${activeTab}`} />;
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-16 pt-8">
      <div className="container mx-auto px-4 max-w-[1200px]">
        
        <div className="text-xs font-semibold tracking-wide mb-8 flex gap-2 text-gray-400 uppercase">
           <Link to="/" className="hover:text-primary transition">Home</Link>
           <span>/</span>
           <span className="text-gray-800">My Account</span>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
           
           {/* Left Sidebar */}
           <div className="w-full md:w-[280px] flex-shrink-0">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative z-10 sticky top-24">
                 <div className="p-5 border-b border-gray-50">
                    <h3 className="font-bold text-gray-800 text-sm">My Account</h3>
                 </div>
                 <div className="p-2 space-y-1">
                    <Link to="/profile/orders" className={`flex items-center justify-between p-3 rounded-lg text-sm font-medium transition group ${activeTab === 'orders' ? 'text-primary bg-green-50 border-l-2 border-primary' : 'text-gray-500 hover:bg-gray-50'}`}>
                       <div className="flex items-center gap-3">
                          {activeTab === 'orders' ? (
                             <div className="w-6 h-6 bg-primary text-white rounded flex items-center justify-center shadow-sm">
                                <FaRegListAlt className="text-xs" />
                             </div>
                          ) : (
                             <FaRegListAlt className="text-gray-400 group-hover:text-primary transition" />
                          )}
                          My Orders
                       </div>
                       <FaChevronRight className={`text-[10px] ${activeTab === 'orders' ? 'text-primary' : 'text-gray-300 group-hover:text-gray-400'}`} />
                    </Link>

                    <Link to="/profile/addresses" className={`flex items-center justify-between p-3 rounded-lg text-sm font-medium transition group ${activeTab === 'addresses' ? 'text-primary bg-green-50 border-l-2 border-primary' : 'text-gray-500 hover:bg-gray-50'}`}>
                       <div className="flex items-center gap-3">
                          {activeTab === 'addresses' ? (
                             <div className="w-6 h-6 bg-primary text-white rounded flex items-center justify-center shadow-sm">
                                <FaMapMarkerAlt className="text-xs" />
                             </div>
                          ) : (
                             <FaMapMarkerAlt className="text-gray-400 group-hover:text-primary transition" />
                          )}
                          My Addresses
                       </div>
                       <FaChevronRight className={`text-[10px] ${activeTab === 'addresses' ? 'text-primary' : 'text-gray-300 group-hover:text-gray-400'}`} />
                    </Link>
                    
                    <Link to="/profile/settings" className={`flex items-center justify-between p-3 rounded-lg text-sm font-medium transition group ${activeTab === 'settings' ? 'text-primary bg-green-50 border-l-2 border-primary' : 'text-gray-500 hover:bg-gray-50'}`}>
                       <div className="flex items-center gap-3">
                          {activeTab === 'settings' ? (
                             <div className="w-6 h-6 bg-primary text-white rounded flex items-center justify-center shadow-sm">
                                <FaCog className="text-xs" />
                             </div>
                          ) : (
                             <FaCog className="text-gray-400 group-hover:text-primary transition" />
                          )}
                          Settings
                       </div>
                       <FaChevronRight className={`text-[10px] ${activeTab === 'settings' ? 'text-primary' : 'text-gray-300 group-hover:text-gray-400'}`} />
                    </Link>
                 </div>
              </div>
           </div>

           {/* Right Panel */}
           <div className="flex-1 w-full flex flex-col min-w-0">
              <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                 <div>
                    <h2 className="text-2xl font-bold text-gray-800">{pageTitle}</h2>
                    <p className="text-sm text-gray-500 font-medium mt-1">{pageSubtitle}</p>
                 </div>
              </div>

              {children}
           </div>

        </div>
      </div>
    </div>
  );
}
