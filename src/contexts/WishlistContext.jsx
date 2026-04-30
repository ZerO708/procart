import React, { createContext, useState, useEffect, useContext } from 'react';
import { axiosClient } from '../api/axiosClient';
import { AuthContext } from './AuthContext';
import toast from 'react-hot-toast';

export const WishlistContext = createContext();

export default function WishlistContextProvider({ children }) {
  const { token } = useContext(AuthContext);
  const [wishlistRaw, setWishlistRaw] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);

  const getWishlist = async () => {
    if (!token) {
      // Guest Wishlist
      const storedRaw = JSON.parse(localStorage.getItem('guestWishlistRaw')) || [];
      setWishlistRaw(storedRaw);
      setWishlistIds(storedRaw.map(item => item._id || item.id));
      return;
    }
    try {
      const { data } = await axiosClient.get('/wishlist');
      setWishlistRaw(data.data);
      setWishlistIds(data.data.map(item => item._id || item.id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getWishlist();
  }, [token]);

  const toggleWishlist = async (product) => {
    const productId = product.id || product._id;

    if (!token) {
      // GUEST LOGIC
      let guestRaw = JSON.parse(localStorage.getItem('guestWishlistRaw')) || [];
      const isExist = guestRaw.find(p => (p.id || p._id) === productId);
      if (isExist) {
         guestRaw = guestRaw.filter(p => (p.id || p._id) !== productId);
         toast.success('Removed from guest wishlist');
      } else {
         guestRaw.push(product);
         toast.success('Added to guest wishlist');
      }
      localStorage.setItem('guestWishlistRaw', JSON.stringify(guestRaw));
      setWishlistRaw(guestRaw);
      setWishlistIds(guestRaw.map(item => item._id || item.id));
      return;
    }

    // AUTHENTICATED LOGIC
    try {
      if (wishlistIds.includes(productId)) {
        const { data } = await axiosClient.delete(`/wishlist/${productId}`);
        toast.success(data.message || 'Removed from wishlist');
        getWishlist(); // refresh full items
      } else {
        const { data } = await axiosClient.post('/wishlist', { productId });
        toast.success(data.message || 'Added to wishlist');
        getWishlist();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error occurred');
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlistRaw, wishlistIds, toggleWishlist, getWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}
