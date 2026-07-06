import React, { useState, useEffect } from 'react';
import { Home, Star, Folder, Mail, Globe, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [activeSection, setActiveSection] = useState('home');
  const navigate = useNavigate();

  const navItems = [
    { id: 'home', name: t('nav.home'), icon: <Home size={18} /> },
    { id: 'skills', name: t('nav.skills'), icon: <Star size={18} /> },
    { id: 'projects', name: t('nav.projects'), icon: <Folder size={18} /> },
    { id: 'contact', name: t('nav.contact'), icon: <Mail size={18} /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects', 'contact'];
      let current = 'home';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <motion.div 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="glass-panel top-navbar"
    >
      <div className="logo-container">
        <h2>NİLAY <span style={{color: 'var(--accent-color)'}}>IŞIK</span></h2>
        <div className="status-indicator">
          <div className="pulse-dot"></div>
          <span>{t('nav.systems_active')}</span>
        </div>
      </div>

      <nav className="nav-menu">
        {navItems.map((item) => (
          <button 
            key={item.id} 
            onClick={() => handleScrollTo(item.id)}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
          >
            <span className="icon-wrapper">{item.icon}</span>
            <span className="nav-text">{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="navbar-right">
        <div className="lang-switcher">
          <Globe size={18} className="lang-icon" />
          <button onClick={() => changeLanguage('tr')} className={i18n.language === 'tr' ? 'active-lang' : ''}>TR</button>
          <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'active-lang' : ''}>EN</button>
          <button onClick={() => changeLanguage('de')} className={i18n.language === 'de' ? 'active-lang' : ''}>DE</button>
          <button onClick={() => changeLanguage('ru')} className={i18n.language === 'ru' ? 'active-lang' : ''}>RU</button>
        </div>
        <button 
          className="admin-access-btn" 
          onClick={() => navigate('/admin')}
          title="Access Command Center"
        >
          <Lock size={16} />
        </button>
      </div>

      <style>{`
        .top-navbar {
          position: fixed;
          top: 1rem;
          left: 50%;
          transform: translateX(-50%) !important;
          width: 90%;
          max-width: 1400px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          border-radius: 20px;
          z-index: 100;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        
        .logo-container h2 {
          font-size: 1.4rem;
          letter-spacing: 2px;
          margin: 0;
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
          align-items: center;
          gap: 2rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 12px;
          text-decoration: none;
          color: var(--text-secondary);
          background: transparent;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          font-family: var(--font-family);
          font-weight: 500;
          font-size: 1rem;
        }

        .nav-item:hover {
          color: var(--text-primary);
        }

        .nav-item.active {
          color: var(--text-primary);
          background: rgba(255,255,255,0.05);
        }
        
        .nav-item.active::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 50%;
          transform: translateX(-50%);
          height: 3px;
          width: 20px;
          border-radius: 2px;
          background: var(--accent-color);
          box-shadow: 0 0 10px var(--accent-color);
        }

        .navbar-right {
          display: flex;
          align-items: center;
        }

        .lang-switcher {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255,255,255,0.05);
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.1);
        }

        .lang-icon {
          color: var(--text-secondary);
          margin-right: 0.2rem;
        }

        .lang-switcher button {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: color 0.3s;
          padding: 0.2rem 0.4rem;
        }

        .lang-switcher button:hover {
          color: var(--text-primary);
        }

        .lang-switcher button.active-lang {
          color: var(--accent-color);
          text-shadow: 0 0 10px var(--accent-color);
        }

        .admin-access-btn {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #ef4444;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          margin-left: 1rem;
          transition: all 0.3s;
        }

        .admin-access-btn:hover {
          background: rgba(239, 68, 68, 0.3);
          box-shadow: 0 0 15px rgba(239, 68, 68, 0.5);
          color: #fff;
          border-color: #ef4444;
        }

        @media (max-width: 900px) {
          .top-navbar {
            top: 0;
            width: 100%;
            border-radius: 0;
            padding: 0 1rem;
            border-top: none;
            border-left: none;
            border-right: none;
          }
          
          .status-indicator, .nav-text, .navbar-right {
            display: none;
          }

          .nav-menu {
            gap: 0.5rem;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Navbar;
