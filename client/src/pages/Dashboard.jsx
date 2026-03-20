import { useAuth } from '../context/AuthContext';
import { User, Shield, Key, History, Settings, ExternalLink, LogOut } from 'lucide-react';
import '../App.css';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-layout">
      {/* Sidebar - Simple and Solid */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo"></div>
          <span style={{ fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.025em' }}>PERN Admin</span>
        </div>
        
        <nav className="nav">
          <a href="#" className="nav-item active"><User size={18} /> Account Profile</a>
          <a href="#" className="nav-item"><Shield size={18} /> Privacy & Security</a>
          <a href="#" className="nav-item"><Key size={18} /> API Credentials</a>
          <a href="#" className="nav-item"><History size={18} /> Login Activity</a>
          <a href="#" className="nav-item"><Settings size={18} /> Settings</a>
        </nav>

        <div className="sidebar-footer">
          <button onClick={logout} className="nav-item" style={{ width: '100%', cursor: 'pointer', background: 'none', border: 'none', outline: 'none' }}>
            <LogOut size={18} color="#ef4444" />
            <span style={{ color: '#ef4444' }}>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-view">
        <header className="page-header">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Account Profile</h2>
          <div style={{ padding: '0.5rem 1rem', background: '#ecfdf5', color: '#059669', fontSize: '0.75rem', fontWeight: 800, borderRadius: '9999px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }}></span>
            Active Session
          </div>
        </header>

        <section className="profile-section">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ width: '4rem', height: '4rem', background: '#e2e8f0', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 800, color: '#475569' }}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>{user?.name}</h3>
              <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Administrator Account</p>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <label>Full Name</label>
              <p>{user?.name}</p>
            </div>
            <div className="info-item">
              <label>Electronic Mail</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>{user?.email}</span>
                <div style={{ fontSize: '0.7rem', background: '#f1f5f9', padding: '0.1rem 0.4rem', border: '1px solid #e2e8f0', borderRadius: '4px', textTransform: 'uppercase', fontWeight: 800, color: '#475569' }}>Primary</div>
              </div>
            </div>
            <div className="info-item">
              <label>Internal Reference ID</label>
              <code style={{ fontSize: '0.85rem', color: '#64748b', background: '#f8fafc', padding: '0.4rem', borderRadius: '6px', border: '1px border #e2e8f0' }}>USER_{user?.id?.toString().padStart(6, '0')}</code>
            </div>
            <div className="info-item">
              <label>Status</label>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Shield size={14} color="#10b981" />
                Verified Administrator
              </p>
            </div>
          </div>
        </section>

        <footer style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
          <div style={{ opacity: 0.5, fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ExternalLink size={12} />
            PostgreSQL instance connected via Node.js v20.x engine
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Dashboard;
