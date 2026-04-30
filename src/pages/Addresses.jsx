import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPlus, FaTrash, FaEdit } from 'react-icons/fa';
import ProfileLayout from '../components/ProfileLayout';

export default function Addresses() {
  const [addresses, setAddresses] = useState([
     { id: 1, title: 'Home', details: 'Sadat City, Abu Bakr\nBuilding 14, Floor 2, Apt 5', default: true },
     { id: 2, title: 'Work', details: 'Cairo, Nasr City\nMakram Ebeid St, Block 22', default: false },
  ]);

  return (
    <ProfileLayout 
       activeTab="addresses" 
       pageTitle="My Addresses" 
       pageSubtitle="Manage your saved delivery locations"
    >
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Add New Box */}
          <div className="bg-green-50/50 border-2 border-dashed border-green-200 rounded-xl flex flex-col items-center justify-center p-8 cursor-pointer hover:bg-green-50 hover:border-primary transition min-h-[220px] shadow-sm group">
             <div className="w-12 h-12 bg-white text-primary rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <FaPlus />
             </div>
             <h4 className="font-bold text-primary group-hover:text-green-700 transition">Add New Address</h4>
          </div>

          {/* Render existing addresses */}
          {addresses.map(addr => (
             <div key={addr.id} className="bg-white border text-left border-gray-100 rounded-xl p-6 shadow-sm relative transition hover:shadow-md min-h-[220px] flex flex-col">
                {addr.default && (
                   <span className="absolute top-4 right-4 bg-primary text-white text-[9px] uppercase font-bold tracking-wider px-2 py-1 rounded-sm shadow-sm">
                      Default
                   </span>
                )}
                
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-lg flex items-center justify-center border border-gray-100">
                      <FaMapMarkerAlt />
                   </div>
                   <h4 className="font-bold text-gray-800 text-lg">{addr.title}</h4>
                </div>

                <div className="text-sm font-medium text-gray-500 whitespace-pre-line leading-relaxed mb-6 flex-grow">
                   {addr.details}
                </div>

                <div className="flex items-center gap-2 mt-auto border-t border-gray-50 pt-4">
                   <button className="flex-1 bg-gray-50 hover:bg-green-50 hover:text-primary text-gray-600 font-bold text-xs py-2 rounded-lg transition border border-gray-100 hover:border-green-100 flex items-center justify-center gap-2">
                      <FaEdit /> Edit
                   </button>
                   <button className="flex-1 bg-gray-50 hover:bg-red-50 hover:text-red-500 text-gray-600 font-bold text-xs py-2 rounded-lg transition border border-gray-100 hover:border-red-100 flex items-center justify-center gap-2">
                      <FaTrash /> Remove
                   </button>
                </div>
             </div>
          ))}

       </div>
    </ProfileLayout>
  );
}
