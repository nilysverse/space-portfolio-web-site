import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Star, Folder, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const navItems = [
    { name: 'Ana Sayfa', path: '/', icon: <Home size={20} /> },
    { name: 'Yetenekler', path: '/skills', icon: <Star size={20} /> },
    { name: 'Projeler', path: '/projects', icon: <Folder size={20} /> },
    { name: 'İletişim', path: '/contact', icon: <Mail size={20} /> },
  ];

  return (
    <motion.div 
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="glass-panel sidebar"
    >
      <div className="logo-container">
        <h2>AERO<span style={{color: 'var(--accent-color)'}}>SPACE</span></h2>
        <div className="status-indicator">
          <div className="pulse-dot"></div>
          <span>Sistemler Aktif</span>
        </div>
      </div>

      <nav className="nav-menu">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="icon-wrapper">{item.icon}</span>
            <span className="nav-text">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>MISSION CONTROL <br/> v1.0.0</p>
      </div>

      <style>{`
        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          width: 280px;
          height: 100vh;
          display: flex;
          flex-direction: column;
          padding: 2rem;
          border-radius: 0;
          border-top: none;
          border-bottom: none;
          border-left: none;
          z-index: 50;
        }

        .logo-container {
          margin-bottom: 4rem;
        }
        
        .logo-container h2 {
          font-size: 1.5rem;
          letter-spacing: 2px;
          margin-bottom: 0.5rem;
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .pulse-dot {
          width: 6px;
          height: 6px;
          background-color: #10b981;
          border-radius: 50%;
          box-shadow: 0 0 10px #10b981;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.5); }
          100% { opacity: 1; transform: scale(1); }
        }

        .nav-menu {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          flex: 1;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: 12px;
          text-decoration: none;
          color: var(--text-secondary);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .nav-item:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
        }

        .nav-item.active {
          color: var(--text-primary);
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
        }
        
        .nav-item.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 3px;
          background: var(--accent-color);
          box-shadow: 0 0 10px var(--accent-color);
        }

        .sidebar-footer {
          margin-top: auto;
          font-size: 0.7rem;
          color: var(--text-secondary);
          text-align: center;
          letter-spacing: 2px;
          opacity: 0.5;
        }

        @media (max-width: 768px) {
          .sidebar {
            width: 100%;
            height: 70px;
            top: auto;
            bottom: 0;
            flex-direction: row;
            padding: 0 1rem;
            align-items: center;
            border-top: 1px solid var(--glass-border);
            border-right: none;
            justify-content: space-between;
          }
          
          .logo-container, .sidebar-footer {
            display: none;
          }

          .nav-menu {
            flex-direction: row;
            justify-content: space-around;
            width: 100%;
          }

          .nav-item {
            padding: 0.5rem;
          }
          
          .nav-text {
            display: none;
          }
          
          .nav-item.active::before {
            height: 3px;
            width: 100%;
            top: 0;
            left: 0;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Sidebar;
