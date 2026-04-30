# 🛒 ProCart

A modern, fully-featured e-commerce storefront built with **React 19**, **Vite**, and **Tailwind CSS**. ProCart provides a seamless shopping experience with product browsing, cart management, user authentication, and secure checkout.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-cyan?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

### 🛍️ Shopping Experience
- **Product Browsing** - Explore all products with detailed information
- **Product Details** - View comprehensive product information with images and reviews
- **Search Functionality** - Find products instantly
- **Categories & Brands** - Filter products by categories and brands
- **Product Filtering** - Advanced filtering options for better product discovery

### 🛒 Cart Management
- **Add to Cart** - Easy product addition to shopping cart
- **Cart Management** - Modify quantities and remove items
- **Persistent Cart State** - Cart data preserved using React Context

### ❤️ Wishlist
- **Save Favorites** - Add products to wishlist for later
- **Wishlist Management** - View and manage saved items
- **Context-based State** - Efficient state management with React Context

### 👤 User Authentication
- **User Registration** - Create new user accounts
- **Login System** - Secure authentication with JWT tokens
- **Password Recovery** - Forgot password and reset password flows
- **Email Verification** - Account verification with verification codes
- **Protected Routes** - Secure pages accessible only to authenticated users

### 🏠 User Profile
- **Profile Settings** - Update user information
- **Order History** - View past orders and order details
- **Saved Addresses** - Manage multiple delivery addresses
- **Account Management** - Complete profile management suite

### 💳 Checkout & Payments
- **Secure Checkout** - Multi-step checkout process
- **Address Selection** - Choose from saved addresses or add new ones
- **Order Confirmation** - Confirmation page after successful purchase

### 📞 Additional Pages
- **Contact Us** - Customer support contact page
- **404 Page** - Friendly not found page

---

## 🛠️ Tech Stack

| Technology | Purpose | Version |
|-----------|---------|---------|
| **React** | UI Library | 19.2.4 |
| **Vite** | Build Tool & Dev Server | 8.0.4 |
| **React Router DOM** | Client-side Routing | 7.14.0 |
| **Tailwind CSS** | Utility-first CSS Framework | 4.2.2 |
| **Axios** | HTTP Client | 1.15.0 |
| **Formik** | Form State Management | 2.4.9 |
| **Yup** | Schema Validation | 1.7.1 |
| **React Hot Toast** | Toast Notifications | 2.6.0 |
| **React Icons** | Icon Library | 5.6.0 |
| **JWT Decode** | JWT Token Decoding | 4.0.0 |
| **React Slick** | Carousel Component | 0.31.0 |

---

## 📋 Prerequisites

- **Node.js** 18.0 or newer
- **npm** 9.0 or newer
- **Git** (for cloning the repository)
- A backend API server (check `.env` configuration)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/ZerO708/procart.git
cd ProCart
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
VITE_API_BASE_URL=http://your-api-url:port/api
```

Update with your backend API endpoint.

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at **http://localhost:5173/**

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (optimized) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

---

## 📁 Project Structure

```
ProCart/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProfileLayout.jsx
│   │   └── ProtectedRoute.jsx
│   ├── contexts/            # React Context API providers
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   └── WishlistContext.jsx
│   ├── pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── Details.jsx
│   │   ├── Cart.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Checkout.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Search.jsx
│   │   ├── ProfileSettings.jsx
│   │   ├── Orders.jsx
│   │   ├── Addresses.jsx
│   │   ├── ContactUs.jsx
│   │   ├── Categories.jsx
│   │   ├── Brands.jsx
│   │   ├── NotFound.jsx
│   │   └── auth/            # Authentication pages
│   │       ├── ForgotPassword.jsx
│   │       ├── VerifyCode.jsx
│   │       └── ResetPassword.jsx
│   ├── api/
│   │   └── axiosClient.js   # Axios configuration
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
├── public/                  # Static assets
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
└── README.md
```

---

## 🔐 State Management

ProCart uses **React Context API** for state management:

### AuthContext
Manages user authentication state:
- Current logged-in user
- JWT tokens
- Authentication status
- Login/Logout functions

### CartContext
Manages shopping cart state:
- Cart items
- Add/remove items
- Update quantities
- Cart total calculation

### WishlistContext
Manages user's wishlist:
- Saved favorite products
- Add/remove from wishlist
- Wishlist count

---

## 🔗 API Integration

All API calls are managed through **Axios** with a centralized configuration in `src/api/axiosClient.js`.

- Base URL configured via environment variables
- Automatic JWT token injection in headers
- Centralized error handling
- Request/response interceptors

---

## 🎨 Styling

The project uses **Tailwind CSS** for styling with the following configuration:

- Responsive design (mobile-first approach)
- Custom color palette
- Utility-first CSS methodology
- PostCSS for preprocessing

---

## 🔒 Security Features

- **Protected Routes** - Authentication required for sensitive pages
- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Passwords hashed on the backend
- **HTTPS Ready** - Configuration supports HTTPS deployment
- **XSS Protection** - React's built-in XSS protection

---

## 📱 Responsive Design

ProCart is fully responsive and optimized for:
- **Mobile** - 320px and up
- **Tablet** - 768px and up
- **Desktop** - 1024px and up
- **Large Screens** - 1280px and up

---

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Environment Variables for Production

Ensure these are set in your deployment platform:
- `VITE_API_BASE_URL` - Production API endpoint

---

## 🐛 Troubleshooting

### Port 5173 already in use
```bash
npm run dev -- --port 3000
```

### Dependencies not installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build failing
```bash
npm run lint        # Check for linting errors
npm run build       # Try building again
```

---

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [React Router Guide](https://reactrouter.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Axios Documentation](https://axios-http.com)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

---

## 👨‍💻 Author

**[ZerO708](https://github.com/ZerO708)**

---

## 📞 Support

For support, please:
- Open an issue on [GitHub Issues](https://github.com/ZerO708/procart/issues)
- Contact us via the Contact Us page
- Check the [GitHub repository](https://github.com/ZerO708/procart)

---

## 🙏 Acknowledgments

- React community for amazing tools and libraries
- Tailwind CSS for utility-first CSS framework
- Vite for blazing fast build tool
- All contributors and users of ProCart

---

**Made with ❤️ by the ProCart Team**

### Preview the production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

- `src/components` shared UI components and layout wrappers
- `src/contexts` global state providers for auth, cart, and wishlist
- `src/pages` route-level screens
- `src/pages/auth` password recovery and verification flows
- `src/api` Axios client configuration

## Routing Overview

- `/` home
- `/products` product listing
- `/products/:id` product details
- `/categories` categories
- `/brands` brands
- `/cart` cart
- `/wishlist` wishlist
- `/checkout` checkout
- `/login` and `/register` authentication
- `/profile/settings`, `/profile/orders`, and `/profile/addresses` account pages
- `/auth/forgot-password`, `/auth/verify-code`, and `/auth/reset-password` recovery flow

## Notes

- Context providers for auth, cart, and wishlist wrap the entire app in `src/App.jsx`.
- Toast notifications are enabled globally through `react-hot-toast`.
