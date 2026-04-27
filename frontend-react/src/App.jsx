/**
 * Vehicle Service Center — Main App
 * Digital Wellness Theme with floating blobs & noise overlay
 */

import React, { useState, useCallback, useMemo } from 'react';
import {
  LayoutDashboard, Users, Truck, Wrench, HardHat, Receipt,
  CreditCard, Database, Sparkles, Menu, X
} from 'lucide-react';

import { MagnificationDock } from './components/MagnificationDock';
import { StaggeredMenu } from './components/StaggeredMenu';
import { ToastContainer } from './components/Toast';
import { Dashboard } from './pages/Dashboard';
import { TablePage } from './pages/TablePage';
import { FullDataPage } from './pages/FullDataPage';
import { TABLES, SECONDARY_TABLES } from './config';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const navigate = useCallback((page) => {
    setCurrentPage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const dockItems = useMemo(() => [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', onClick: () => navigate('dashboard') },
    { icon: <Users size={20} />, label: 'Customers', onClick: () => navigate('customer') },
    { icon: <Truck size={20} />, label: 'Vehicles', onClick: () => navigate('vehicle') },
    { icon: <Wrench size={20} />, label: 'Services', onClick: () => navigate('service') },
    { icon: <HardHat size={20} />, label: 'Mechanics', onClick: () => navigate('mechanic') },
    { icon: <Receipt size={20} />, label: 'Invoices', onClick: () => navigate('invoice') },
    { icon: <CreditCard size={20} />, label: 'Payments', onClick: () => navigate('payment') },
    { icon: <Database size={20} />, label: 'Full Data', onClick: () => navigate('fulldata') },
  ], [navigate]);

  const menuItems = useMemo(() =>
    SECONDARY_TABLES.map(key => ({
      label: TABLES[key]?.label || key,
      tableKey: key,
      onClick: () => navigate(key),
    })),
    [navigate]
  );

  const menuSocialItems = useMemo(() => [
    { label: 'Dashboard', onClick: () => navigate('dashboard') },
    { label: 'Full Data', onClick: () => navigate('fulldata') },
    { label: 'Customers', onClick: () => navigate('customer') },
    { label: 'Vehicles', onClick: () => navigate('vehicle') },
  ], [navigate]);

  const renderPage = () => {
    if (currentPage === 'dashboard') return <Dashboard onNavigate={navigate} />;
    if (currentPage === 'fulldata') return <FullDataPage />;
    if (TABLES[currentPage]) return <TablePage key={currentPage} tableKey={currentPage} onModalChange={setModalOpen} />;
    return <Dashboard onNavigate={navigate} />;
  };

  return (
    <>
      {/* Floating background blobs */}
      <div className="blob blob-sage" />
      <div className="blob blob-lavender" />
      <div className="blob blob-peach" />

      {/* Noise grain overlay */}
      <div className="noise-overlay" />

      {/* Page shell (blurs when modal is open) */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          minHeight: '100vh',
          transition: 'filter 0.3s ease',
          filter: modalOpen ? 'blur(6px)' : 'none',
        }}
      >
        {/* Header */}
        <header style={{
          position: 'sticky',
          top: 0,
          zIndex: 80,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          backgroundColor: 'rgba(253, 252, 248, 0.8)',
          borderBottom: '1px solid rgba(231, 229, 228, 0.5)',
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 24px',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            {/* Logo */}
            <div
              onClick={() => navigate('dashboard')}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
            >
              <div style={{
                background: '#FFB7B2',
                padding: '10px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(255, 183, 178, 0.3)',
              }}>
                <Sparkles size={18} style={{ color: '#292524' }} />
              </div>
              <h1 style={{
                fontSize: '18px',
                fontWeight: 700,
                color: '#292524',
                letterSpacing: '-0.025em',
                margin: 0,
              }}>
                Vehicle<span style={{ color: '#78716C' }}>Service</span>
              </h1>
            </div>

            {/* Right side */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {/* Breadcrumb */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#78716C' }}>
                <button
                  onClick={() => navigate('dashboard')}
                  style={{
                    background: 'transparent', border: 'none', cursor: 'pointer',
                    fontWeight: 500, fontSize: '14px', color: '#78716C',
                    fontFamily: 'inherit',
                  }}
                >Home</button>
                {currentPage !== 'dashboard' && (
                  <>
                    <span style={{ color: '#d6d3d1' }}>/</span>
                    <span style={{ color: '#292524', fontWeight: 600 }}>
                      {currentPage === 'fulldata' ? 'Full Data' : TABLES[currentPage]?.label || currentPage}
                    </span>
                  </>
                )}
              </div>

              {/* Menu Toggle */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '8px 16px', borderRadius: '16px',
                  background: menuOpen ? '#292524' : 'rgba(255,255,255,0.6)',
                  backdropFilter: 'blur(8px)',
                  border: menuOpen ? 'none' : '1px solid rgba(231,229,228,0.5)',
                  cursor: 'pointer',
                  color: menuOpen ? '#FDFCF8' : '#292524',
                  fontWeight: 600, fontSize: '12px',
                  textTransform: 'uppercase', letterSpacing: '0.05em',
                  fontFamily: 'inherit',
                  transition: 'all 0.25s ease',
                }}
              >
                {menuOpen ? 'Close' : 'Menu'}
                {menuOpen ? <X size={14} /> : <Menu size={14} />}
              </button>
            </div>
          </div>
        </header>

        {/* Staggered Menu */}
        <StaggeredMenu
          items={menuItems}
          socialItems={menuSocialItems}
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
          accentColor="#FFB7B2"
          colors={['#292524', '#E8EFE8', '#FDFCF8']}
        />

        {/* Main Content */}
        <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 24px 140px' }}>
          {renderPage()}
        </main>

        {/* Magnification Dock */}
        <div style={{
          position: 'fixed', bottom: '24px', left: '50%',
          transform: 'translateX(-50%)', zIndex: 85,
        }}>
          <MagnificationDock
            items={dockItems}
            panelHeight={64}
            baseItemSize={46}
            magnification={62}
            distance={140}
            spring={{ mass: 0.1, stiffness: 150, damping: 20 }}
          />
        </div>
      </div>

      <ToastContainer />
    </>
  );
}
