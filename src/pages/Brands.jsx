import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { axiosClient } from '../api/axiosClient';

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getBrands = async () => {
      try {
        const { data } = await axiosClient.get('/brands');
        setBrands(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getBrands();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Brands Header */}
      <div className="bg-[#a855f7] text-white py-12 mb-8 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
           <div className="text-xs font-semibold tracking-wide mb-6 flex gap-2 text-purple-100">
             <Link to="/" className="hover:text-white transition">Home</Link>
             <span>/</span>
             <span className="text-white">Brands</span>
           </div>
           
           <div className="flex items-center gap-6">
             <div className="w-16 h-16 rounded-xl bg-white/20 p-3 shadow-lg flex items-center justify-center backdrop-blur-sm">
               <svg className="w-full h-full text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
             </div>
             <div>
               <h1 className="text-4xl font-bold mb-2 tracking-tight">Top Brands</h1>
               <p className="text-purple-100 font-medium">Shop from your favorite brands</p>
             </div>
           </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {loading ? (
          <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {brands.map((brand) => (
              <Link to={`/products?brand=${brand._id}`} key={brand._id} className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 p-8 flex flex-col items-center gap-6 hover:shadow-lg hover:border-primary transition-all duration-300 hover:-translate-y-1">
                <div className="w-full h-20 flex items-center justify-center">
                  <img src={brand.image} alt={brand.name} className="max-w-[90%] max-h-full object-contain mix-blend-multiply hover:scale-105 transition-transform" />
                </div>
                <h3 className="text-xs font-bold text-gray-800 text-center uppercase tracking-wider">{brand.name}</h3>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
