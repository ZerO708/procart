import React, { createContext, useState, useEffect, useContext } from 'react';
import { axiosClient } from '../api/axiosClient';
import { AuthContext } from './AuthContext';
import toast from 'react-hot-toast';

export const CartContext = createContext();

export default function CartContextProvider({ children }) {
  const { token } = useContext(AuthContext);
  const [cart, setCart] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  
  // Guest Cart State
  const [guestCart, setGuestCart] = useState(() => {
    const saved = localStorage.getItem('guestCart');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync guest cart to local storage
  useEffect(() => {
    if (!token) {
      localStorage.setItem('guestCart', JSON.stringify(guestCart));
      setCartCount(guestCart.reduce((sum, item) => sum + item.count, 0));
    }
  }, [guestCart, token]);

  const getUserCart = async () => {
    try {
      const { data } = await axiosClient.get('/cart');
      setCart(data.data);
      setCartCount(data.numOfCartItems);
    } catch (err) {
      setCart(null);
      setCartCount(0);
    }
  };

  const addProductToCart = async (product) => {
    if (token) {
      try {
        const { data } = await axiosClient.post('/cart', { productId: product.id || product._id });
        setCart(data.data);
        setCartCount(data.numOfCartItems);
        toast.success(data.message || 'Added to cart successfully');
      } catch (err) {
        toast.error(err.response?.data?.message || 'Error adding to cart');
      }
    } else {
      // Guest logic
      const existingItem = guestCart.find(item => item.product._id === (product.id || product._id));
      if (existingItem) {
        setGuestCart(guestCart.map(item => item.product._id === existingItem.product._id ? { ...item, count: item.count + 1 } : item));
      } else {
        setGuestCart([...guestCart, { product: { ...product, _id: product.id || product._id }, count: 1, price: product.price, _id: Date.now() }]);
      }
      toast.success('Product added to your guest cart!');
    }
  };

  const updateProductQuantity = async (productId, count) => {
    if (token) {
      try {
        const { data } = await axiosClient.put(`/cart/${productId}`, { count });
        setCart(data.data);
        setCartCount(data.numOfCartItems);
      } catch (err) {
        toast.error('Error updating quantity');
      }
    } else {
      if (count < 1) return removeProductFromCart(productId);
      setGuestCart(guestCart.map(item => item.product._id === productId ? { ...item, count } : item));
    }
  };

  const removeProductFromCart = async (productId) => {
    if (token) {
      try {
        const { data } = await axiosClient.delete(`/cart/${productId}`);
        setCart(data.data);
        setCartCount(data.numOfCartItems);
        toast.success('Product removed');
      } catch (err) {
        toast.error('Error removing product');
      }
    } else {
      setGuestCart(guestCart.filter(item => item.product._id !== productId));
      toast.success('Product removed');
    }
  };

  const clearCart = async () => {
    if (token) {
      try {
        await axiosClient.delete('/cart');
        setCart(null);
        setCartCount(0);
        toast.success('Cart cleared');
      } catch (err) {
        toast.error('Error clearing cart');
      }
    } else {
      setGuestCart([]);
      toast.success('Cart cleared');
    }
  };

  useEffect(() => {
    if (token) {
      getUserCart();
    }
  }, [token]);

  return (
    <CartContext.Provider value={{ cart, guestCart, cartCount, addProductToCart, updateProductQuantity, removeProductFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}
