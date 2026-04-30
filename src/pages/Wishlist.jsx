import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { WishlistContext } from '../contexts/WishlistContext';
import { CartContext } from '../contexts/CartContext';
import { FaHeartBroken, FaTrashAlt } from 'react-icons/fa';

export default function Wishlist() {
  const { wishlistRaw, toggleWishlist } = useContext(WishlistContext);
  const { addProductToCart } = useContext(CartContext);

  return (
    <div className="bg-gray-50 min-h-screen pb-12 pt-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-xs font-semibold tracking-wide mb-8 flex gap-2 text-gray-500">
           <Link to="/" className="hover:text-primary transition">Home</Link>
           <span>/</span>
           <span className="text-gray-800">Wishlist</span>
        </div>

        <div className="flex items-center gap-4 mb-8">
           <div className="w-12 h-12 bg-red-100 text-[#ef4444] rounded-full flex items-center justify-center text-xl">
             <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
           </div>
           <div>
             <h1 className="text-3xl font-bold text-gray-800 tracking-tight">My Wishlist</h1>
             <p className="text-gray-500 font-medium text-sm">{wishlistRaw.length} item{wishlistRaw.length !== 1 && 's'} saved</p>
           </div>
        </div>

         {wishlistRaw.length === 0 ? (
             <div className="text-center py-24 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                <FaHeartBroken className="text-7xl text-gray-200 mb-6" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Your Wishlist is Empty</h3>
                <p className="text-gray-500 mb-6">You haven't added any products to your wishlist yet.</p>
                <Link to="/products" className="bg-primary text-white font-bold px-8 py-3 rounded-md hover:bg-green-600 transition">
                  Browse Products
                </Link>
             </div>
         ) : (
           <>
             <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden mb-8">
                <div className="overflow-x-auto">
                   <table className="w-full text-left border-collapse">
                      <thead>
                         <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
                            <th className="py-4 px-6 font-semibold w-2/5">Product</th>
                            <th className="py-4 px-6 font-semibold w-1/5 text-center">Price</th>
                            <th className="py-4 px-6 font-semibold w-1/5 text-center">Status</th>
                            <th className="py-4 px-6 font-semibold w-1/5 text-center">Actions</th>
                         </tr>
                      </thead>
                      <tbody>
                         {wishlistRaw.map(item => (
                            <tr key={item._id || item.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                               <td className="py-5 px-6">
                                  <div className="flex items-center gap-4">
                                     <div className="w-20 h-20 bg-white rounded-lg p-2 border border-gray-100 shadow-sm flex-shrink-0">
                                        <img src={item.imageCover || (item.images && item.images[0]) || item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
                                     </div>
                                     <div>
                                        <Link to={`/products/${item._id || item.id}`} className="font-bold text-gray-800 hover:text-primary transition line-clamp-1">{item.title}</Link>
                                        <span className="text-xs text-gray-400 font-semibold">{item.category?.name}</span>
                                     </div>
                                  </div>
                               </td>
                               <td className="py-5 px-6 text-center">
                                  <span className="font-bold text-gray-800 text-lg">{item.price} EGP</span>
                               </td>
                               <td className="py-5 px-6 text-center">
                                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 font-bold text-[10px] rounded-sm tracking-wide">
                                     <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                     In Stock
                                  </span>
                               </td>
                               <td className="py-5 px-6">
                                  <div className="flex items-center justify-center gap-3">
                                     <button onClick={() => addProductToCart(item)} className="bg-primary hover:bg-green-600 text-white px-5 py-2.5 rounded-md font-bold text-sm shadow-sm transition">
                                        Add to Cart
                                     </button>
                                     <button onClick={() => toggleWishlist(item)} className="w-10 h-10 border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 rounded-md flex items-center justify-center transition">
                                        <FaTrashAlt className="text-sm" />
                                     </button>
                                  </div>
                               </td>
                            </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
             </div>
             <Link to="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary transition font-semibold text-sm">
                &larr; Continue Shopping
             </Link>
           </>
         )}
      </div>
    </div>
  );
}
