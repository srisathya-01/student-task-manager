import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <main className="main-content">
        {/* Mobile header */}
        <div style={{
          display: 'none',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px',
          background: 'var(--bg-card)',
          borderBottom: '1px solid var(--border)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
          className="mobile-header"
        >
          <div style={{ fontWeight: 700, fontSize: 16 }}>📚 TaskMaster</div>
          <button
            onClick={() => setMobileOpen(true)}
            className="btn btn-ghost btn-icon"
            style={{ fontSize: 20 }}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>

        {/* Page content rendered here */}
        <Outlet />
      </main>

      <style>{`
        @media (max-width: 768px) {
          .mobile-header { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
