import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t } = useTranslation();
  const { scrollY } = useScroll();
  const rocketY = useTransform(scrollY, [0, 1000], ['100%', '-200%']);
  
  // Removed concept tree badges per user request

  return (
    <motion.section 
      id="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="page-container home-page"
    >
      {/* Deep Parallax 3D Objects */}
      <motion.img 
        src="/space-station.png" 
        alt="Space Station" 
        className="parallax-obj space-station"
        animate={{
          y: [0, -30, 0],
          rotateZ: [0, 2, 0]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />



      <div className="hero-content-wrapper">
        <motion.div 
          className="hero-content glass-panel"
          initial={{ opacity: 0, x: -50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
        >
          <div className="system-badge">
            <span className="pulse-dot"></span> SYSTEM_ONLINE // LEVEL_1_ACCESS
          </div>
          <motion.h1 
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          >
            {t('home.title_line1')} <br/>
            <span className="text-glow">{t('home.title_line2')}</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="hero-subtitle"
          >
            {t('home.subtitle')}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="hero-actions"
          >
            <button className="btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>{t('home.btn_explore')}</button>
            <button className="btn-secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>{t('home.btn_mission')}</button>
          </motion.div>
        </motion.div>
      </div>

      <div className="hero-visual">
        {/* Holographic Profile Widget */}
        <motion.div className="profile-container">
          <motion.div 
            className="profile-ring"
            animate={{ rotateZ: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          ></motion.div>
          
          <motion.div 
            className="profile-ring-reverse"
            animate={{ rotateZ: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          ></motion.div>

          <img 
            src="/profile.png" 
            alt="Commander Profile" 
            className="profile-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://ui-avatars.com/api/?name=Nilay+ISIK&background=0D1117&color=0EA5E9&size=256&font-size=0.33&bold=true"; // Fallback placeholder
            }}
          />
        </motion.div>

      </div>

      <style>{`
        .home-page {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: calc(100vh - 100px);
          position: relative;
        }

        .parallax-obj {
          position: absolute;
          z-index: 1;
          pointer-events: none;
          opacity: 0.7;
          filter: drop-shadow(0 0 20px rgba(255,255,255,0.1));
        }

        .space-station {
          top: 5%;
          left: 5%;
          width: 30vw;
          max-width: 400px;
          opacity: 0.4;
          filter: blur(2px);
        }



        .hero-content-wrapper {
          flex: 0 0 45%;
          z-index: 10;
        }

        .system-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'Courier New', Courier, monospace;
          color: #0ea5e9;
          font-size: 0.8rem;
          letter-spacing: 1px;
          margin-bottom: 1.5rem;
          background: rgba(14, 165, 233, 0.1);
          padding: 6px 12px;
          border-radius: 4px;
          border: 1px solid rgba(14, 165, 233, 0.3);
        }

        .pulse-dot {
          width: 6px; height: 6px;
          background: #0ea5e9;
          border-radius: 50%;
          box-shadow: 0 0 8px #0ea5e9;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.5); }
          100% { opacity: 1; transform: scale(1); }
        }

        .hero-content {
          padding: 4rem;
          width: 100%;
          background: linear-gradient(135deg, rgba(14, 165, 233, 0.03) 0%, rgba(5, 5, 10, 0.85) 100%);
          border: 1px solid rgba(14, 165, 233, 0.2);
          border-top: 1px solid rgba(14, 165, 233, 0.5);
          border-left: 1px solid rgba(14, 165, 233, 0.4);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6), inset 0 0 30px rgba(14, 165, 233, 0.05);
          position: relative;
          overflow: hidden; /* For scanline */
        }
        
        .scanline-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 50%, rgba(14, 165, 233, 0.03) 51%);
          background-size: 100% 4px;
          z-index: 1;
          pointer-events: none;
        }

        .scan-beam {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: #0ea5e9;
          box-shadow: 0 0 15px #0ea5e9, 0 0 30px #0ea5e9;
          z-index: 2;
          animation: scanLine 6s linear infinite;
          opacity: 0;
        }

        @keyframes scanLine {
          0% { top: -10px; opacity: 0; }
          5% { opacity: 0.6; }
          95% { opacity: 0.6; }
          100% { top: 100%; opacity: 0; }
        }
        
        .hero-content::before {
          content: '';
          position: absolute;
          top: -2px; left: -2px;
          width: 30px; height: 30px;
          border-top: 3px solid #0ea5e9;
          border-left: 3px solid #0ea5e9;
          background: transparent;
          box-shadow: -5px -5px 15px rgba(14, 165, 233, 0.4);
        }

        .hero-content h1 {
          font-size: 3.5rem;
          line-height: 1.15;
          background: linear-gradient(to right, #ffffff, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          position: relative;
          z-index: 10;
        }

        .text-glow {
          color: transparent;
          -webkit-text-stroke: 1px rgba(14, 165, 233, 0.9);
          text-shadow: 0 0 20px rgba(14, 165, 233, 0.6);
          display: block;
          margin-top: 0.5rem;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          margin: 2rem 0 3rem 0;
          font-weight: 300;
          color: #cbd5e1;
          line-height: 1.8;
          max-width: 90%;
        }

        .hero-actions {
          display: flex;
          gap: 1.5rem;
        }

        .btn-primary {
          background: rgba(14, 165, 233, 0.15);
          border: 1px solid rgba(14, 165, 233, 0.6);
          color: #0ea5e9;
          padding: 1rem 2.5rem;
          border-radius: 4px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-size: 0.9rem;
          cursor: pointer;
          box-shadow: 0 0 15px rgba(14, 165, 233, 0.2), inset 0 0 10px rgba(14, 165, 233, 0.1);
          transition: all 0.3s ease;
          position: relative;
        }

        .btn-primary:hover {
          background: rgba(14, 165, 233, 0.3);
          border-color: #0ea5e9;
          box-shadow: 0 0 25px rgba(14, 165, 233, 0.5), inset 0 0 15px rgba(14, 165, 233, 0.3);
          color: #fff;
          text-shadow: 0 0 8px #fff;
          transform: translateY(-2px);
        }

        .btn-secondary {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #e2e8f0;
          padding: 1rem 2.5rem;
          border-radius: 4px;
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.5);
          color: #fff;
          transform: translateY(-2px);
        }

        .hero-visual {
          flex: 0 0 55%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 80vh;
        }

        .profile-container {
          position: relative;
          width: 450px;
          height: 450px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }

        .profile-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 2px dashed rgba(14, 165, 233, 0.4);
          border-radius: 50%;
          box-shadow: 0 0 30px rgba(14, 165, 233, 0.2);
        }

        .profile-ring-reverse {
          position: absolute;
          width: 110%;
          height: 110%;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-top: 2px solid rgba(14, 165, 233, 0.8);
          border-bottom: 2px solid rgba(14, 165, 233, 0.8);
          border-radius: 50%;
          box-shadow: inset 0 0 20px rgba(14, 165, 233, 0.1);
        }

        .profile-image {
          width: 85%;
          height: 85%;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid rgba(14, 165, 233, 0.5);
          box-shadow: 0 0 50px rgba(14, 165, 233, 0.3);
          background-color: var(--bg-color);
        }



        @media (max-width: 1200px) {
          .hero-content h1 { font-size: 2.8rem; }
          .astronaut-container { width: 90%; }
        }

        @media (max-width: 900px) {
          .home-page {
            flex-direction: column;
            justify-content: flex-start;
            align-items: stretch;
          }
          .hero-content-wrapper {
            flex: none;
            width: 100%;
            margin-bottom: 4rem;
          }
          .hero-content {
            padding: 2.5rem; /* Reduced padding for smaller screens */
          }
          .hero-visual {
            flex: none;
            width: 100%;
            height: 600px;
          }
          .space-station, .satellite { display: none; }
        }

        @media (max-width: 768px) {
          .hero-content {
            padding: 1.5rem; /* Drastically reduced padding for mobile */
          }
          .hero-content h1 {
            font-size: 2rem;
          }
          .hero-subtitle {
            font-size: 1rem;
            max-width: 100%;
          }
          .hero-actions {
            flex-direction: column;
            gap: 1rem;
          }
          .btn-primary, .btn-secondary {
            width: 100%;
            text-align: center;
          }
          .profile-container {
            width: 300px;
            height: 300px;
          }
          .hero-visual {
            height: 400px;
          }
        }
      `}</style>
    </motion.section>
  );
};

export default Home;
