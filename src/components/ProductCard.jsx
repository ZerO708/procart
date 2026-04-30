import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaStar, FaEye, FaSyncAlt, FaPlus } from 'react-icons/fa';
import { CartContext } from '../contexts/CartContext';
import { WishlistContext } from '../contexts/WishlistContext';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addProductToCart } = useContext(CartContext);
  const { wishlistIds, toggleWishlist } = useContext(WishlistContext);
  const isWishlisted = wishlistIds?.includes(product.id || product._id);

  // Fallback for generating dummy discount since the API might not always have it
  const hasDiscount = product.priceAfterDiscount || (product.price > 500 && product.price % 2 === 0);
  const discountPercent = product.priceAfterDiscount 
    ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100) 
    : 15;
  
  const currentPrice = product.priceAfterDiscount || product.price;
  const oldPrice = product.priceAfterDiscount ? product.price : (hasDiscount ? Math.round(product.price * 1.15) : null);

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent Link navigation
    e.stopPropagation();
    addProductToCart(product);
  };

  const handleActionClick = (e, actionName) => {
    e.preventDefault(); 
    e.stopPropagation();
    toast.success(`${actionName} added!`);
  }

  return (
    <div className="product-card group relative p-4 border border-gray-200 hover:border-primary hover:shadow-lg transition-all duration-300 rounded-lg bg-white flex flex-col h-full overflow-hidden">
      
      {/* Badges */}
      {hasDiscount && (
        <span className="absolute top-4 left-4 bg-accent text-white text-[10px] font-bold px-2.5 py-1 rounded-full z-10 shadow-md">
          -{discountPercent}%
        </span>
      )}

      {/* Hover Action Icons */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product.id || product._id); }} className={`w-8 h-8 bg-white border rounded-full flex items-center justify-center transition shadow-md hover:shadow-lg ${isWishlisted ? 'text-white bg-accent border-accent' : 'text-gray-600 border-gray-200 hover:text-primary hover:border-primary'}`}><FaHeart className="text-xs" /></button>
        <button onClick={(e) => handleActionClick(e, 'Compare')} className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition shadow-md hover:shadow-lg"><FaSyncAlt className="text-xs" /></button>
        <button onClick={(e) => handleActionClick(e, 'Quick View')} className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition shadow-md hover:shadow-lg"><FaEye className="text-xs" /></button>
      </div>

      <Link to={`/products/${product.id}`} className="flex-grow flex flex-col relative z-0">
        {/* Image */}
        <div className="w-full h-48 mb-4 flex items-center justify-center overflow-hidden">
           <img src={product.imageCover} alt={product.title} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
        </div>

        {/* Info */}
        <div className="flex-grow flex flex-col justify-end">
          <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1 block line-clamp-1">{product.category?.name}</span>
          <h3 className="text-[13px] font-bold text-gray-800 line-clamp-2 mb-2 leading-tight">
            {product.title}
          </h3>
          <div className="flex items-center gap-1 mb-3">
             <div className="flex text-yellow-400 text-[10px]">
               <FaStar/> <FaStar/> <FaStar/> <FaStar/> <FaStar className="text-gray-300"/>
             </div>
             <span className="text-[10px] text-gray-500 font-medium">{product.ratingsAverage} ({product.ratingsQuantity || Math.floor(Math.random() * 50) + 1})</span>
          </div>
        </div>
      </Link>

      {/* Bottom Action Section */}
      <div className="flex justify-between items-end mt-auto pt-2 relative z-10">
        <div className="flex items-end gap-2">
           <span className="text-primary font-bold text-lg leading-none">{currentPrice} EGP</span>
           {oldPrice && <span className="text-gray-400 text-xs line-through leading-none pb-0.5">{oldPrice} EGP</span>}
        </div>
        <button 
          onClick={handleAddToCart}
          className="w-8 h-8 min-w-[2rem] bg-primary text-white rounded-full flex items-center justify-center hover:bg-dark-primary transition-colors shadow-md hover:shadow-lg focus:outline-none hover:scale-110 transform"
        >
          <FaPlus className="text-xs" />
        </button>
      </div>

    </div>
  );
}
