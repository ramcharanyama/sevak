import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Toast from './components/Toast';
import Layout from './components/Layout';

import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import ProviderProfileScreen from './screens/ProviderProfileScreen';
import BookingScreen from './screens/BookingScreen';
import MyBookingsScreen from './screens/MyBookingsScreen';
import RateReviewScreen from './screens/RateReviewScreen';
import ProfileScreen from './screens/ProfileScreen';
import ProviderDashboardScreen from './screens/ProviderDashboardScreen';
import StatsScreen from './screens/StatsScreen';
import ProviderOnboardingScreen from './screens/ProviderOnboardingScreen';

function AppRoutes() {
  return (
    <Routes>
      {/* Auth screens — no nav */}
      <Route path="/" element={<SplashScreen />} />
      <Route path="/login" element={<LoginScreen />} />

      {/* Customer Routes — with nav */}
      <Route path="/home" element={
        <Layout><HomeScreen /></Layout>
      } />
      <Route path="/search" element={
        <Layout><SearchScreen /></Layout>
      } />
      <Route path="/provider/:id" element={
        <Layout hideNav><ProviderProfileScreen /></Layout>
      } />
      <Route path="/booking/:id" element={
        <Layout hideNav><BookingScreen /></Layout>
      } />
      <Route path="/my-bookings" element={
        <Layout><MyBookingsScreen /></Layout>
      } />
      <Route path="/rate/:id" element={
        <Layout hideNav><RateReviewScreen /></Layout>
      } />
      <Route path="/profile" element={
        <Layout><ProfileScreen /></Layout>
      } />

      {/* Provider Routes — with nav */}
      <Route path="/provider-dashboard" element={
        <Layout><ProviderDashboardScreen /></Layout>
      } />
      <Route path="/stats" element={
        <Layout><StatsScreen /></Layout>
      } />
      <Route path="/onboarding" element={
        <Layout hideNav><ProviderOnboardingScreen /></Layout>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app-shell">
          <AppRoutes />
          <Toast />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
