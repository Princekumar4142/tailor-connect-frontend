import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloatButton from './components/WhatsAppFloatButton';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import TailorList from './pages/TailorList';
import TailorProfile from './pages/TailorProfile';
import VirtualTryOn from './pages/VirtualTryOn';
import SmartSuggestions from './pages/SmartSuggestions';
import FabricStore from './pages/FabricStore';
import AlterationBooking from './pages/AlterationBooking';
import MarketInsights from './pages/MarketInsights';
import CorporateOrders from './pages/CorporateOrders';
import Connect from './pages/Connect';
import CreateOrder from './pages/CreateOrder';
import CustomerDashboard from './pages/CustomerDashboard';
import TailorDashboard from './pages/TailorDashboard';
import GarmentDetail from './pages/GarmentDetail';
import AdminDashboard from './pages/AdminDashboard';
import SavedItems from './pages/SavedItems';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/tailors" element={<TailorList />} />
          <Route path="/tailors/:id" element={<TailorProfile />} />
          <Route path="/item/:slug" element={<GarmentDetail />} />
          <Route path="/saved" element={<SavedItems />} />
          <Route path="/virtual-try-on" element={<VirtualTryOn />} />
          <Route path="/smart-suggestions" element={<SmartSuggestions />} />
          <Route path="/fabrics" element={<FabricStore />} />
          <Route path="/alterations" element={<AlterationBooking />} />
          <Route path="/market-insights" element={<MarketInsights />} />
          <Route path="/corporate" element={<CorporateOrders />} />
          <Route path="/connect" element={<Connect />} />

          <Route
            path="/order/new/:tailorId"
            element={
              <ProtectedRoute role="customer">
                <CreateOrder />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="customer">
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tailor-dashboard"
            element={
              <ProtectedRoute role="tailor">
                <TailorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloatButton />
    </div>
  );
}
