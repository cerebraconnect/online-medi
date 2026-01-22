import React from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import CatalogPage from './components/CatalogPage';
import UploadPage from './components/UploadPage';
import OrderStatusPage from './components/OrderStatusPage';
import PharmacistPortalPage from './components/PharmacistPortalPage';
import MedicalHistoryPage from './components/MedicalHistoryPage';
import ArchitecturePage from './components/ArchitecturePage';

const NavMenu = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  // We hide the global nav on specific pages to respect their unique layouts,
  // but for the purpose of the demo, we put a floating toggle or just a simple top bar 
  // on the root to navigate between "screens".
  
  return (
    <div className="bg-slate-900 text-white py-2 px-4 overflow-x-auto flex gap-4 text-sm font-medium whitespace-nowrap sticky top-0 z-[100]">
      <span className="text-gray-400 font-bold uppercase tracking-wider text-xs flex items-center mr-2">Demo Nav:</span>
      <Link to="/" className={`hover:text-primary ${location.pathname === '/' ? 'text-primary' : ''}`}>Landing</Link>
      <Link to="/catalog" className={`hover:text-primary ${location.pathname === '/catalog' ? 'text-primary' : ''}`}>Catalog</Link>
      <Link to="/upload" className={`hover:text-primary ${location.pathname === '/upload' ? 'text-primary' : ''}`}>Prescription Upload</Link>
      <Link to="/order-status" className={`hover:text-primary ${location.pathname === '/order-status' ? 'text-primary' : ''}`}>Order Status</Link>
      <Link to="/pharmacist" className={`hover:text-primary ${location.pathname === '/pharmacist' ? 'text-primary' : ''}`}>Pharmacist Portal</Link>
      <Link to="/history" className={`hover:text-primary ${location.pathname === '/history' ? 'text-primary' : ''}`}>Medical History</Link>
      <Link to="/architecture" className={`hover:text-primary ${location.pathname === '/architecture' ? 'text-primary' : ''}`}>Architecture</Link>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <NavMenu />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/order-status" element={<OrderStatusPage />} />
        <Route path="/pharmacist" element={<PharmacistPortalPage />} />
        <Route path="/history" element={<MedicalHistoryPage />} />
        <Route path="/architecture" element={<ArchitecturePage />} />
      </Routes>
    </HashRouter>
  );
};

export default App;