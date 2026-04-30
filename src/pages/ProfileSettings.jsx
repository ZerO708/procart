import React, { useState } from 'react';
import { FaRegUserCircle, FaLock, FaEyeSlash, FaCog } from 'react-icons/fa';
import ProfileLayout from '../components/ProfileLayout';

export default function ProfileSettings() {
  const [profileForm, setProfileForm] = useState({
     fullName: 'Ahmed Abd Al-Muti',
     email: 'ahmedmuti@gmail.com', // Filled mock
     phone: '010xxxxxxxxx'
  });

  const [passwordForm, setPasswordForm] = useState({
     current: '',
     newPass: '',
     confirm: ''
  });

  return (
    <ProfileLayout 
       activeTab="settings" 
       pageTitle="Account Settings" 
       pageSubtitle="Update your profile information and change your password"
    >
      {/* Profile Box */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative z-10 transition hover:shadow-md">
         <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4 mb-8">
               <div className="w-12 h-12 bg-green-50 text-primary rounded-lg flex items-center justify-center text-xl shadow-sm">
                  <FaRegUserCircle />
               </div>
               <div>
                  <h3 className="font-bold text-gray-800 text-lg">Profile Information</h3>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">Update your personal details</p>
               </div>
            </div>

            <div className="space-y-6 flex flex-col items-start w-full max-w-2xl">
               <div className="w-full">
                  <label className="block text-xs font-bold text-gray-700 mb-2">Full Name</label>
                  <input type="text" value={profileForm.fullName} onChange={(e) => setProfileForm({...profileForm, fullName: e.target.value})} className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition shadow-sm text-sm" />
               </div>
               
               <div className="w-full">
                  <label className="block text-xs font-bold text-gray-700 mb-2">Email Address</label>
                  <input type="email" value={profileForm.email} onChange={(e) => setProfileForm({...profileForm, email: e.target.value})} className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition shadow-sm text-sm" />
               </div>

               <div className="w-full">
                  <label className="block text-xs font-bold text-gray-700 mb-2">Phone Number</label>
                  <input type="tel" value={profileForm.phone} onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})} className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition shadow-sm text-sm" />
               </div>

               <button className="bg-primary hover:bg-green-600 text-white font-bold py-3.5 px-8 rounded-lg shadow-md transition text-sm mt-4 inline-flex items-center gap-2">
                  <FaCog /> Save Changes
               </button>
            </div>
         </div>
      </div>

      {/* Account Info Box */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative z-10 transition hover:shadow-md">
         <div className="p-6 sm:p-8">
            <h3 className="font-bold text-gray-800 text-lg mb-6">Account Information</h3>
            
            <div className="space-y-4 text-sm max-w-2xl bg-gray-50 p-6 rounded-lg border border-gray-100">
               <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">User ID</span>
                  <span className="font-black text-gray-800">5a73b9e</span>
               </div>
               <div className="flex justify-between items-center py-2">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Role</span>
                  <span className="bg-green-100/50 text-primary border border-green-200 font-bold px-3 py-1 rounded-md text-[10px] uppercase tracking-wider">User</span>
               </div>
            </div>
         </div>
      </div>

      {/* Security Box */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative z-10 transition hover:shadow-md">
         <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4 mb-8">
               <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-lg flex items-center justify-center text-xl shadow-sm">
                  <FaLock />
               </div>
               <div>
                  <h3 className="font-bold text-gray-800 text-lg">Change Password</h3>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">Update your account password</p>
               </div>
            </div>

            <div className="space-y-6 flex flex-col items-start w-full max-w-2xl">
               <div className="w-full relative">
                  <label className="block text-xs font-bold text-gray-700 mb-2">Current Password</label>
                  <input type="password" placeholder="Enter your current password" value={passwordForm.current} onChange={(e) => setPasswordForm({...passwordForm, current: e.target.value})} className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition shadow-sm text-sm" />
                  <FaEyeSlash className="absolute right-4 top-11 text-gray-400 cursor-pointer hover:text-gray-600 transition" />
               </div>
               
               <div className="w-full relative">
                  <label className="block text-xs font-bold text-gray-700 mb-2">New Password</label>
                  <input type="password" placeholder="Enter your new password" value={passwordForm.newPass} onChange={(e) => setPasswordForm({...passwordForm, newPass: e.target.value})} className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition shadow-sm text-sm" />
                  <p className="text-[10px] text-gray-400 font-medium mt-1.5 ml-1">Must be at least 8 characters.</p>
                  <FaEyeSlash className="absolute right-4 top-11 text-gray-400 cursor-pointer hover:text-gray-600 transition" />
               </div>

               <div className="w-full relative">
                  <label className="block text-xs font-bold text-gray-700 mb-2">Confirm New Password</label>
                  <input type="password" placeholder="Confirm your new password" value={passwordForm.confirm} onChange={(e) => setPasswordForm({...passwordForm, confirm: e.target.value})} className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition shadow-sm text-sm" />
                  <FaEyeSlash className="absolute right-4 top-11 text-gray-400 cursor-pointer hover:text-gray-600 transition" />
               </div>

               <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-8 rounded-lg shadow-md transition text-sm mt-4 inline-flex items-center gap-2">
                  <FaLock /> Change Password
               </button>
            </div>
         </div>
      </div>
    </ProfileLayout>
  );
}
