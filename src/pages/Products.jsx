import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { axiosClient } from '../api/axiosClient';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get('category');
  const brandId = searchParams.get('brand');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const catRes = await axiosClient.get('/categories');
        setCategories(catRes.data.data);

        const brandRes = await axiosClient.get('/brands');
        setBrands(brandRes.data.data);

        let url = '/products';
        if (categoryId) url = `/products?category=${categoryId}`;
        else if (brandId) url = `/products?brand=${brandId}`;
        
        const prodRes = await axiosClient.get(url);
        setProducts(prodRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [categoryId, brandId]);

  const activeCategory = categoryId ? categories.find(c => c._id === categoryId) : null;
  const activeBrand = brandId ? brands.find(b => b._id === brandId) : null;
  
  const activeLabel = activeCategory ? activeCategory.name : (activeBrand ? activeBrand.name : 'All Products');
  const activeImage = activeCategory ? activeCategory.image : (activeBrand ? activeBrand.image : null);

  const clearFilter = () => {
    searchParams.delete('category');
    searchParams.delete('brand');
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Category Header */}
      <div className="bg-[#1fc661] text-white py-12 mb-8 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
           <div className="text-xs font-semibold tracking-wide mb-6 flex gap-2 text-green-50">
             <Link to="/" className="hover:text-white transition">Home</Link>
             <span>/</span>
             <Link to="/categories" className="hover:text-white transition">Shop</Link>
             <span>/</span>
             <span className="text-white">{activeLabel}</span>
           </div>
           
           <div className="flex items-center gap-6">
             {activeImage && (
               <div className="w-16 h-16 rounded-xl bg-white p-1 shadow-lg flex items-center justify-center">
                 <img src={activeImage} alt={activeLabel} className="max-w-full max-h-full object-contain rounded-lg mix-blend-multiply hover:scale-110 transition"/>
               </div>
             )}
             <div>
               <h1 className="text-4xl font-bold mb-2 tracking-tight">{activeLabel}</h1>
               <p className="text-green-50 font-medium">Browse products in {activeLabel}</p>
             </div>
           </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-transparent mb-6">
           <div className="flex items-center gap-4 text-sm">
             <span className="text-gray-700 font-bold flex items-center gap-2">
               <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd"></path></svg>
               Active Filters:
             </span>
             {(activeCategory || activeBrand) && (
               <button 
                 onClick={clearFilter}
                 className="bg-green-100 text-primary px-3 py-1.5 rounded-md flex items-center gap-2 font-bold hover:bg-green-200 transition text-xs"
               >
                 {activeLabel} 
                 <span className="text-gray-400 hover:text-red-500 font-bold ml-1">×</span>
               </button>
             )}
             {(activeCategory || activeBrand) && (
               <button onClick={clearFilter} className="text-gray-500 hover:text-primary font-medium text-xs underline decoration-gray-400 hover:decoration-primary transition underline-offset-4">
                 Clear all
               </button>
             )}
             {!(activeCategory || activeBrand) && <span className="text-gray-400 italic text-xs">None</span>}
           </div>
           
           <div className="text-gray-500 text-sm mt-4 sm:mt-0 font-medium">
              Showing <span className="font-bold text-gray-800">{products.length}</span> products
           </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div></div>
        ) : products.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-xl shadow-sm border border-gray-100">
             <h3 className="text-2xl font-bold text-gray-800 mb-2">No products found</h3>
             <p className="text-gray-500 mb-6">There are no products available in this section.</p>
             <button onClick={clearFilter} className="bg-primary text-white font-bold px-6 py-2 rounded-md hover:bg-green-600 transition">
               Clear Filters
             </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {products.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
