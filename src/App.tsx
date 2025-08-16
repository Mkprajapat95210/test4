import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AboutPage from './pages/AboutPage';
import AboutThreePage from './pages/AboutThreePage';
import AllProductPage from './pages/AllProductPage';
import BlogPage from './pages/BlogPage';
import BlogDetailsPage from './pages/BlogDetailsPage';
import BlogDetailsSidebarPage from './pages/BlogDetailsSidebarPage';
import CartPage from './pages/CartPage';
import CartPaymentPage from './pages/CartPaymentPage';
import CartPersonalPage from './pages/CartPersonalPage';
import CartThankYouPage from './pages/CartThankYouPage';
import ContactPage from './pages/ContactPage';
import DashboardPage from './pages/DashboardPage';
import DashboardProfilePage from './pages/DashboardProfilePage';
import DownloadPage from './pages/DownloadPage';
import EarningPage from './pages/EarningPage';
import FollowerPage from './pages/FollowerPage';
import FollowingPage from './pages/FollowingPage';
import IndexPage from './pages/IndexPage';
import Index2Page from './pages/Index2Page';
import IndexThreePage from './pages/IndexThreePage';
import IndexTwoPage from './pages/IndexTwoPage';
import LoginPage from './pages/LoginPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import ProductDetaisPage from './pages/ProductDetaisPage';
import ProfilePage from './pages/ProfilePage';
import RefundPage from './pages/RefundPage';
import RegisterPage from './pages/RegisterPage';
import ReviewPage from './pages/ReviewPage';
import SettingPage from './pages/SettingPage';
import StatementPage from './pages/StatementPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<AboutPage />} />
        <Route path="/about-three" element={<AboutThreePage />} />
        <Route path="/all-product" element={<AllProductPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog-details" element={<BlogDetailsPage />} />
        <Route path="/blog-details-sidebar" element={<BlogDetailsSidebarPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/cart-payment" element={<CartPaymentPage />} />
        <Route path="/cart-personal" element={<CartPersonalPage />} />
        <Route path="/cart-thank-you" element={<CartThankYouPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard-profile" element={<DashboardProfilePage />} />
        <Route path="/download" element={<DownloadPage />} />
        <Route path="/earning" element={<EarningPage />} />
        <Route path="/follower" element={<FollowerPage />} />
        <Route path="/following" element={<FollowingPage />} />
        <Route path="/" element={<IndexPage />} />
        <Route path="/index2" element={<Index2Page />} />
        <Route path="/index-three" element={<IndexThreePage />} />
        <Route path="/index-two" element={<IndexTwoPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/product-details" element={<ProductDetailsPage />} />
        <Route path="/product-detais" element={<ProductDetaisPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/refund" element={<RefundPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/setting" element={<SettingPage />} />
        <Route path="/statement" element={<StatementPage />} />
    </Routes>
  );
}

export default App;
