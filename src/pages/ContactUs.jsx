import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPaperPlane, FaHeadset, FaQuestionCircle } from 'react-icons/fa';

export default function ContactUs() {
  return (
    <div className="bg-gray-50 min-h-screen pb-16 pt-8">
      {/* Hero Section */}
      <div className="bg-primary text-white py-12 mb-8 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
           <div className="text-xs font-semibold tracking-wide mb-6 flex gap-2 text-green-100 uppercase">
             <Link to="/" className="hover:text-white transition">Home</Link>
             <span>/</span>
             <span className="text-white">Contact Us</span>
           </div>
           
           <div className="flex items-center gap-6">
             <div className="w-16 h-16 rounded-xl bg-white/20 p-3 shadow-lg flex items-center justify-center backdrop-blur-sm shadow-black/10">
                <FaHeadset className="text-3xl text-white" />
             </div>
             <div>
               <h1 className="text-4xl font-bold mb-2 tracking-tight">Contact Us</h1>
               <p className="text-green-50 font-medium">We'd love to hear from you. Get in touch with our team.</p>
             </div>
           </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
         <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Column: Contact Info Cards */}
            <div className="w-full lg:w-1/3 flex flex-col gap-4">
               {/* Phone */}
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4 hover:shadow-md transition">
                  <div className="w-10 h-10 rounded-full bg-green-50 text-primary flex items-center justify-center flex-shrink-0">
                     <FaPhoneAlt />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-800 text-sm mb-1">Phone</h3>
                     <p className="text-xs text-gray-500 mb-1">Mon-Fri from 8am to 6pm</p>
                     <p className="font-bold text-primary">+1 (800) 123 4567</p>
                  </div>
               </div>

               {/* Email */}
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4 hover:shadow-md transition">
                  <div className="w-10 h-10 rounded-full bg-green-50 text-primary flex items-center justify-center flex-shrink-0">
                     <FaEnvelope />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-800 text-sm mb-1">Email</h3>
                     <p className="text-xs text-gray-500 mb-1">We'll respond within 24 hours!</p>
                     <p className="font-bold text-primary hover:underline cursor-pointer">support@freshcart.com</p>
                  </div>
               </div>

               {/* Office */}
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4 hover:shadow-md transition">
                  <div className="w-10 h-10 rounded-full bg-green-50 text-primary flex items-center justify-center flex-shrink-0">
                     <FaMapMarkerAlt />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-800 text-sm mb-1">Office</h3>
                     <p className="text-xs text-gray-500 leading-relaxed">
                        123 Commerce Street<br/>
                        New York, NY 10001<br/>
                        United States
                     </p>
                  </div>
               </div>

               {/* Business Hours */}
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4 hover:shadow-md transition">
                  <div className="w-10 h-10 rounded-full bg-green-50 text-primary flex items-center justify-center flex-shrink-0">
                     <FaClock />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-800 text-sm mb-1">Business Hours</h3>
                     <p className="text-xs text-gray-500 leading-relaxed">
                        Monday - Friday: 8am - 6pm<br/>
                        Saturday: 9am - 4pm<br/>
                        Sunday: Closed
                     </p>
                  </div>
               </div>

               {/* Follow Us */}
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition">
                  <h3 className="font-bold text-gray-800 text-sm mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                     <a href="#" className="w-10 h-10 rounded-full bg-gray-50 hover:bg-green-50 hover:text-primary text-gray-600 flex items-center justify-center transition border border-gray-100 shadow-sm">
                        <FaFacebookF />
                     </a>
                     <a href="#" className="w-10 h-10 rounded-full bg-gray-50 hover:bg-green-50 hover:text-primary text-gray-600 flex items-center justify-center transition border border-gray-100 shadow-sm">
                        <FaTwitter />
                     </a>
                     <a href="#" className="w-10 h-10 rounded-full bg-gray-50 hover:bg-green-50 hover:text-primary text-gray-600 flex items-center justify-center transition border border-gray-100 shadow-sm">
                        <FaInstagram />
                     </a>
                     <a href="#" className="w-10 h-10 rounded-full bg-gray-50 hover:bg-green-50 hover:text-primary text-gray-600 flex items-center justify-center transition border border-gray-100 shadow-sm">
                        <FaLinkedinIn />
                     </a>
                  </div>
               </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="w-full lg:w-2/3 flex flex-col gap-6">
               <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-6">
                     <div className="w-10 h-10 rounded-full bg-green-50 text-primary flex items-center justify-center">
                        <FaHeadset className="text-xl" />
                     </div>
                     <div>
                        <h2 className="text-xl font-bold text-gray-800">Send us a Message</h2>
                        <p className="text-gray-500 text-sm">Fill out the form and we'll get back to you</p>
                     </div>
                  </div>

                  <form className="space-y-6">
                     <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1">
                           <label className="block text-xs font-semibold text-gray-600 mb-2">Full Name</label>
                           <input type="text" placeholder="John Doe" className="w-full border border-gray-200 rounded-md py-3 px-4 focus:ring-primary focus:border-primary text-sm bg-white focus:bg-gray-50 transition outline-none" />
                        </div>
                        <div className="flex-1">
                           <label className="block text-xs font-semibold text-gray-600 mb-2">Email Address</label>
                           <input type="email" placeholder="john@example.com" className="w-full border border-gray-200 rounded-md py-3 px-4 focus:ring-primary focus:border-primary text-sm bg-white focus:bg-gray-50 transition outline-none" />
                        </div>
                     </div>

                     <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2">Subject</label>
                        <select className="w-full border border-gray-200 rounded-md py-3 px-4 focus:ring-primary focus:border-primary text-sm text-gray-600 bg-white focus:bg-gray-50 transition outline-none appearance-none">
                           <option value="">Select a subject</option>
                           <option value="orders">Orders & Delivery</option>
                           <option value="returns">Returns & Refunds</option>
                           <option value="products">Product Information</option>
                           <option value="other">Other</option>
                        </select>
                     </div>

                     <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2">Message</label>
                        <textarea rows="6" placeholder="How can we help you?" className="w-full border border-gray-200 rounded-md py-3 px-4 focus:ring-primary focus:border-primary text-sm bg-white focus:bg-gray-50 transition outline-none resize-none"></textarea>
                     </div>

                     <button type="submit" className="bg-primary hover:bg-green-600 text-white font-bold py-3 px-6 rounded-md shadow-sm transition flex items-center justify-center gap-2 text-sm">
                        <FaPaperPlane className="text-white/80" /> Send Message
                     </button>
                  </form>
               </div>

               {/* Help Center Banner */}
               <div className="bg-green-50 border border-green-100 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center flex-shrink-0 shadow-sm border border-green-200">
                     <FaQuestionCircle className="text-2xl" />
                  </div>
                  <div className="flex-1">
                     <h3 className="text-gray-800 font-bold mb-1">Looking for quick answers?</h3>
                     <p className="text-gray-600 text-sm mb-3">Check out our Help Center for frequently asked questions about orders, shipping, returns, and more.</p>
                     <Link to="/help" className="text-primary font-bold text-sm hover:underline hover:text-green-600 transition flex items-center gap-1">
                        Visit Help Center <span>&rarr;</span>
                     </Link>
                  </div>
               </div>

            </div>

         </div>
      </div>
    </div>
  );
}
