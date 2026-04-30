import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Brands from './pages/Brands';
import Wishlist from './pages/Wishlist';
import NotFound from './pages/NotFound';
import ContactUs from './pages/ContactUs';
import Checkout from './pages/Checkout';
import ProfileSettings from './pages/ProfileSettings';
import Orders from './pages/Orders';
import Addresses from './pages/Addresses';
import Search from './pages/Search';
import ForgotPassword from './pages/auth/ForgotPassword';
import VerifyCode from './pages/auth/VerifyCode';
import ResetPassword from './pages/auth/ResetPassword';
import AuthContextProvider from './contexts/AuthContext';
import CartContextProvider from './contexts/CartContext';
import WishlistContextProvider from './contexts/WishlistContext';
import { Toaster } from 'react-hot-toast';

import Details from './pages/Details';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'cart', element: <Cart /> },
      { path: 'products', element: <Products /> },
      { path: 'products/:id', element: <Details /> },
      { path: 'categories', element: <Categories /> },
      { path: 'brands', element: <Brands /> },
      { path: 'wishlist', element: <Wishlist /> },
      { path: 'contact', element: <ContactUs /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'profile/settings', element: <ProfileSettings /> },
      { path: 'profile/orders', element: <Orders /> },
      { path: 'profile/addresses', element: <Addresses /> },
      { path: 'search', element: <Search /> },
      { path: 'auth/forgot-password', element: <ForgotPassword /> },
      { path: 'auth/verify-code', element: <VerifyCode /> },
      { path: 'auth/reset-password', element: <ResetPassword /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

function App() {
  return (
    <AuthContextProvider>
      <CartContextProvider>
        <WishlistContextProvider>
          <RouterProvider router={router} />
          <Toaster position="top-right" />
        </WishlistContextProvider>
      </CartContextProvider>
    </AuthContextProvider>
  );
}

export default App;
