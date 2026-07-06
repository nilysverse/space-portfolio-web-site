import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { GitBranch, Briefcase, Camera, Palette, Terminal, Lock } from 'lucide-react';

const Contact = () => {
  const { t } = useTranslation();
  const [accessCode, setAccessCode] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [messageSent, setMessageSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // LÜTFEN BURAYA KENDİ WEB3FORMS API ANAHTARINIZI YAZIN
  // Anahtarı almak için: https://web3forms.com/ adresine gidip email adresinizi girin.
  const WEB3FORMS_ACCESS_KEY = 'e3ccd3b3-02cb-44ef-b2c0-bc73aebd32f2';

  const handleAccessSubmit = (e) => {
    e.preventDefault();
    if (accessCode === 'AERO-77X') {
      setIsAuthorized(true);
      setHasError(false);
    } else {
      setHasError(true);
      setTimeout(() => setHasError(false), 2000);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);

    try {
      // 1. Send email via Web3Forms API
      if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== 'YOUR_ACCESS_KEY_HERE') {
        try {
          const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              access_key: WEB3FORMS_ACCESS_KEY,
              name: formData.name,
              email: formData.email,
              message: formData.message
            })
          });
          
          const result = await response.json();
          if (!result.success) {
            alert("Web3Forms Sunucu Hatası: " + (result.message || "Bilinmeyen Hata"));
            console.error("Web3Forms error details:", result);
          }
        } catch (fetchErr) {
          alert("Tarayıcı/Ağ Bağlantısı Hatası: " + fetchErr.message);
          console.warn("Web3Forms network error, but proceeding to save locally.", fetchErr);
        }
      }

      // 2. Save locally for the Admin Dashboard
      const newMessage = {
        ...formData,
        id: Date.now(),
        date: new Date().toISOString()
      };

      const existingMessages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
      localStorage.setItem('contact_messages', JSON.stringify([...existingMessages, newMessage]));
      
      setMessageSent(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error("Mail gönderme hatası:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <motion.section 
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="page-container contact-page"
    >
      {/* Floating Space Shuttle */}
      <motion.img 
        src="/space-shuttle.png" 
        alt="Space Shuttle" 
        className="floating-shuttle"
        animate={{
          y: [-15, 15, -15],
          rotateZ: [-2, 2, -2],
          x: [-10, 10, -10]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="terminal-container">
        {/* Top Bar of the Terminal */}
        <div className="terminal-header">
          <div className="status-indicator">
            <div className="pulse-dot"></div>
            <span>{t('contact.status')}</span>
          </div>
          <div className="terminal-title">
            <Terminal size={16} /> SECURE_COMMS_LINK
          </div>
        </div>

        <div className="terminal-body">
          <div className="direct-links-section">
            <h3 className="neon-text">[{t('contact.direct_links')}]</h3>
            <div className="social-grid">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="social-btn"><GitBranch size={20} /> GITHUB_REPO</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-btn"><Briefcase size={20} /> LINKEDIN_PROFILE</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-btn"><Camera size={20} /> INSTA_FEED</a>
              <a href="https://behance.net" target="_blank" rel="noreferrer" className="social-btn"><Palette size={20} /> BEHANCE_PORTFOLIO</a>
            </div>
          </div>

          <div className="divider"></div>

          <div className="transmission-section">
            {!isAuthorized ? (
              <form onSubmit={handleAccessSubmit} className="auth-form">
                <div className="auth-prompt">
                  <Lock size={18} className="lock-icon" />
                  <span className="auth-text">{t('contact.auth_required')}</span>
                </div>
                
                <div className="input-group">
                  <span className="prompt-symbol">{'>'}</span>
                  <input 
                    type="text" 
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                    className={`terminal-input ${hasError ? 'error-pulse' : ''}`}
                    placeholder="_ _ _ _ - _ _ _"
                    maxLength={8}
                    autoComplete="off"
                  />
                </div>

                {hasError && <p className="error-text">ACCESS DENIED. INVALID CODE.</p>}

                <button type="submit" className="tactical-btn">
                  {t('contact.submit')}
                </button>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="authorized-content"
              >
                <h3 className="neon-text">[{t('contact.access_granted')}]</h3>
                
                {messageSent ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="success-msg"
                  >
                    <Terminal size={48} className="success-icon" />
                    <h4>TRANSMISSION SUCCESSFUL</h4>
                    <p>Sinyal ulaştı. Yönetici paneline kaydedildi.</p>
                    <button className="tactical-btn" onClick={() => setMessageSent(false)}>YENİ MESAJ</button>
                  </motion.div>
                ) : (
                  <>
                    <p>{t('contact.awaiting_input')}</p>
                    <form className="contact-form" onSubmit={handleSendMessage}>
                      <input 
                        type="text" 
                        placeholder={t('contact.name_placeholder')} 
                        className="form-input" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                      <input 
                        type="email" 
                        placeholder={t('contact.email_placeholder')} 
                        className="form-input" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                      />
                      <textarea 
                        placeholder={t('contact.message_placeholder')} 
                        className="form-input text-area" 
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        required
                      ></textarea>
                      <button type="submit" className="tactical-btn confirm-btn" disabled={isSending}>
                        {isSending ? 'İLETİLİYOR...' : t('contact.send_btn')}
                      </button>
                    </form>
                  </>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
      {/* Rocket Launch Effect */}
      <motion.div className="rocket-launch-container">
        <motion.div 
          className="rocket-exhaust"
          animate={{
            scaleY: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{ duration: 0.1, repeat: Infinity }}
        />
        <motion.div 
          className="rocket-exhaust-smoke"
          animate={{
            scale: [1, 1.5, 2],
            opacity: [0.5, 0.2, 0],
            y: [0, 50, 100]
          }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
        <motion.img 
          src="/space-shuttle.png" 
          alt="Space Shuttle Launch" 
          className="launching-rocket"
          animate={{
            y: [-5, 5, -5],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <style>{`
        .contact-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6rem 2rem;
          background-color: transparent;
          position: relative;
        }

        .terminal-container {
          width: 100%;
          max-width: 1100px;
          background: rgba(10, 15, 30, 0.7);
          border: 1px solid rgba(59, 130, 246, 0.4);
          border-radius: 16px;
          box-shadow: 0 0 50px rgba(59, 130, 246, 0.15), inset 0 0 30px rgba(59, 130, 246, 0.1);
          font-family: 'Courier New', Courier, monospace;
          color: #e2e8f0;
          overflow: hidden;
          position: relative;
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          transform: perspective(1000px) rotateX(2deg);
        }

        /* Scanline effect */
        .terminal-container::before {
          content: " ";
          display: block;
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          right: 0;
          background: linear-gradient(
            to bottom,
            rgba(59, 130, 246, 0) 50%,
            rgba(59, 130, 246, 0.05) 50%
          );
          background-size: 100% 4px;
          z-index: 2;
          pointer-events: none;
        }

        .terminal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.2rem 2rem;
          background: rgba(59, 130, 246, 0.15);
          border-bottom: 1px solid rgba(59, 130, 246, 0.4);
          font-size: 1rem;
          letter-spacing: 2px;
          font-weight: bold;
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          color: #60a5fa;
          text-shadow: 0 0 10px rgba(96, 165, 250, 0.5);
        }

        .pulse-dot {
          width: 10px;
          height: 10px;
          background-color: #3b82f6;
          border-radius: 50%;
          box-shadow: 0 0 15px #60a5fa, 0 0 5px #fff;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.3); }
          100% { opacity: 1; transform: scale(1); }
        }

        .terminal-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #94a3b8;
        }

        .terminal-body {
          padding: 4rem;
          position: relative;
          z-index: 3;
        }

        .neon-text {
          color: #60a5fa;
          text-shadow: 0 0 15px rgba(59, 130, 246, 0.6);
          margin-bottom: 2rem;
          font-weight: bold;
          letter-spacing: 3px;
          font-size: 1.4rem;
        }

        .social-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
        }

        .social-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.2rem;
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 12px;
          color: #e2e8f0;
          text-decoration: none;
          font-size: 1.1rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .social-btn:hover {
          background: rgba(59, 130, 246, 0.15);
          border-color: #60a5fa;
          box-shadow: 0 0 25px rgba(59, 130, 246, 0.3);
          transform: translateY(-4px) scale(1.02);
          color: #fff;
        }

        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent);
          margin: 4rem 0;
        }

        .auth-prompt {
          display: flex;
          align-items: flex-start;
          gap: 1.2rem;
          margin-bottom: 2.5rem;
          color: #f87171; /* High contrast red */
          text-shadow: 0 0 10px rgba(248, 113, 113, 0.6);
          font-size: 1.2rem;
        }

        .lock-icon {
          flex-shrink: 0;
          margin-top: 4px;
          width: 24px;
          height: 24px;
        }

        .input-group {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .prompt-symbol {
          font-size: 2.5rem;
          font-weight: bold;
          color: #3b82f6;
          animation: blink 1s infinite;
          text-shadow: 0 0 15px rgba(59, 130, 246, 0.8);
        }

        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }

        .terminal-input {
          background: transparent;
          border: none;
          border-bottom: 3px solid #3b82f6;
          color: #fff;
          font-family: 'Courier New', Courier, monospace;
          font-size: 2.2rem;
          padding: 0.5rem;
          width: 320px;
          outline: none;
          letter-spacing: 5px;
          text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
        }

        .terminal-input:focus {
          box-shadow: 0 15px 15px -15px rgba(59, 130, 246, 0.8);
          border-color: #60a5fa;
        }

        .terminal-input::placeholder {
          color: rgba(96, 165, 250, 0.3);
          text-shadow: none;
        }

        .error-pulse {
          border-color: #f87171;
          color: #f87171;
          text-shadow: 0 0 10px rgba(248, 113, 113, 0.8);
          animation: shake 0.4s;
        }

        .error-text {
          color: #f87171;
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
          text-shadow: 0 0 5px rgba(248, 113, 113, 0.5);
        }

        @keyframes shake {
          0% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          50% { transform: translateX(10px); }
          75% { transform: translateX(-10px); }
          100% { transform: translateX(0); }
        }

        .tactical-btn {
          background: rgba(59, 130, 246, 0.15);
          border: 1px solid #60a5fa;
          color: #fff;
          padding: 1.2rem 3rem;
          font-family: 'Courier New', Courier, monospace;
          font-weight: bold;
          font-size: 1.2rem;
          border-radius: 8px;
          letter-spacing: 2px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          text-transform: uppercase;
          box-shadow: 0 0 15px rgba(59, 130, 246, 0.2);
        }

        .tactical-btn:hover {
          background: rgba(59, 130, 246, 0.3);
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.5);
          transform: translateY(-3px);
          border-color: #fff;
        }

        .authorized-content {
          color: #e2e8f0;
          font-size: 1.1rem;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-top: 3rem;
        }

        .form-input {
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(59, 130, 246, 0.3);
          border-radius: 12px;
          color: #fff;
          padding: 1.5rem;
          font-family: inherit;
          font-size: 1.1rem;
          outline: none;
          transition: all 0.3s;
        }

        .form-input:focus {
          border-color: #60a5fa;
          box-shadow: inset 0 0 15px rgba(59, 130, 246, 0.2), 0 0 20px rgba(59, 130, 246, 0.3);
          background: rgba(0, 0, 0, 0.6);
        }

        .text-area {
          resize: vertical;
          min-height: 150px;
        }

        .confirm-btn {
          align-self: flex-start;
          margin-top: 1rem;
        }

        .success-msg {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1.5rem;
          margin-top: 3rem;
          padding: 3rem;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: 12px;
        }

        .success-icon {
          color: #10b981;
          margin-bottom: 1rem;
          filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.5));
        }

        .success-msg h4 {
          color: #10b981;
          letter-spacing: 2px;
          font-size: 1.2rem;
        }

        .floating-shuttle {
          position: absolute;
          top: 30%;
          right: 2%;
          width: 450px;
          opacity: 0.6;
          z-index: 1; /* Behind the terminal */
          pointer-events: none;
          filter: drop-shadow(0 0 30px rgba(14, 165, 233, 0.4));
        }

        @media (max-width: 768px) {
          .contact-page {
            padding: 4rem 1rem;
            overflow: hidden;
          }
          
          .floating-shuttle {
            display: none; /* Hide on mobile to prevent clutter */
          }
          
          .terminal-body { padding: 1.5rem; }
          .terminal-input { width: 100%; font-size: 1.2rem; }
          .prompt-symbol { font-size: 1.5rem; }
          
          .rocket-launch-container { 
            width: 150px; 
            bottom: 5%; 
            left: -5%;
            z-index: 1; /* Push behind the terminal container on mobile */
            opacity: 0.15; /* Make it a faint watermark */
          }
        }

        .rocket-launch-container {
          position: absolute;
          bottom: 10%;
          left: 5%;
          width: 300px;
          z-index: 50;
          pointer-events: none;
          transform: rotate(15deg);
        }

        .launching-rocket {
          width: 100%;
          position: relative;
          z-index: 3;
          filter: drop-shadow(0 0 30px rgba(59, 130, 246, 0.8));
        }

        .rocket-exhaust {
          position: absolute;
          bottom: -25%;
          left: 38%;
          width: 24%;
          height: 120%;
          background: linear-gradient(to bottom, #fff 0%, #60a5fa 20%, #3b82f6 60%, transparent 100%);
          filter: blur(12px);
          z-index: 2;
          border-radius: 50% 50% 0 0;
          transform-origin: top center;
          mix-blend-mode: screen;
        }

        .rocket-exhaust-smoke {
          position: absolute;
          bottom: -40%;
          left: 25%;
          width: 50%;
          height: 100%;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, transparent 70%);
          filter: blur(20px);
          z-index: 1;
          border-radius: 50%;
        }
      `}</style>
    </motion.section>
  );
};

export default Contact;
