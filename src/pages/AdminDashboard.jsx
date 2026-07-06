import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LogOut, Mail, Clock, User, Trash2 } from 'lucide-react';
import Background from '../components/Background';

const AdminDashboard = () => {
  const [messages, setMessages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Korumalı Rota Kontrolü
    const isLoggedIn = localStorage.getItem('isAdminLoggedIn');
    if (isLoggedIn !== 'true') {
      navigate('/admin');
      return;
    }

    // Mesajları Yükle
    const savedMessages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
    setMessages(savedMessages.reverse()); // En yeni en üstte
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    navigate('/');
  };

  const handleDelete = (id) => {
    const updatedMessages = messages.filter(msg => msg.id !== id);
    setMessages(updatedMessages);
    localStorage.setItem('contact_messages', JSON.stringify(updatedMessages));
  };

  return (
    <div className="admin-dashboard">
      <Background />
      <div className="dashboard-content">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="dashboard-container glass-panel"
        >
          <header className="dashboard-header">
            <div>
              <h1 className="neon-text">AEROSPACE COMMAND CENTER</h1>
              <p className="subtitle">Gelen İletişim Sinyalleri (Local Storage Mode)</p>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              <LogOut size={18} />
              SYSTEM_LOGOUT
            </button>
          </header>

          <div className="messages-grid">
            {messages.length === 0 ? (
              <div className="no-messages">
                <Mail size={48} className="empty-icon" />
                <p>Henüz yeni bir sinyal (mesaj) yok.</p>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="message-card glass-panel"
                >
                  <div className="message-header">
                    <div className="sender-info">
                      <User size={16} className="text-accent" />
                      <span className="sender-name">{msg.name}</span>
                    </div>
                    <div className="sender-email">
                      <Mail size={16} className="text-accent" />
                      <a href={`mailto:${msg.email}`}>{msg.email}</a>
                    </div>
                    <div className="message-time">
                      <Clock size={16} className="text-secondary" />
                      <span>{new Date(msg.date).toLocaleString()}</span>
                    </div>
                    <button onClick={() => handleDelete(msg.id)} className="delete-btn">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="message-body">
                    <p>{msg.message}</p>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>
      </div>

      <style>{`
        .admin-dashboard {
          min-height: 100vh;
          background-color: transparent;
          display: flex;
          justify-content: center;
          padding: 4rem 2rem;
          position: relative;
        }

        .dashboard-content {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1200px;
        }

        .dashboard-container {
          padding: 2rem;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(59, 130, 246, 0.2);
          padding-bottom: 1.5rem;
          margin-bottom: 2rem;
        }

        .neon-text {
          color: #60a5fa;
          font-family: monospace;
          letter-spacing: 2px;
          margin-bottom: 0.5rem;
          text-shadow: 0 0 15px rgba(59, 130, 246, 0.5);
        }

        .subtitle {
          color: #94a3b8;
          font-size: 0.9rem;
        }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid #ef4444;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          font-family: monospace;
          cursor: pointer;
          transition: all 0.3s;
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.2);
          box-shadow: 0 0 15px rgba(239, 68, 68, 0.4);
        }

        .messages-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .no-messages {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 5rem 0;
          color: #64748b;
          gap: 1rem;
        }

        .empty-icon {
          opacity: 0.5;
        }

        .message-card {
          padding: 1.5rem;
          background: rgba(0, 0, 0, 0.4);
          border-left: 4px solid #3b82f6;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .message-header {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 1rem;
        }

        .sender-info, .sender-email, .message-time {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: monospace;
        }

        .sender-name {
          color: #f8fafc;
          font-weight: bold;
          font-size: 1.1rem;
        }

        .sender-email a {
          color: #60a5fa;
          text-decoration: none;
        }

        .sender-email a:hover {
          text-decoration: underline;
        }

        .text-accent {
          color: #3b82f6;
        }

        .text-secondary {
          color: #94a3b8;
        }

        .message-time {
          margin-left: auto;
          color: #94a3b8;
          font-size: 0.9rem;
        }

        .delete-btn {
          background: transparent;
          border: none;
          color: #ef4444;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 4px;
          transition: all 0.2s;
        }

        .delete-btn:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .message-body {
          color: #cbd5e1;
          line-height: 1.6;
          font-size: 1.05rem;
          white-space: pre-wrap;
        }

        @media (max-width: 768px) {
          .message-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.8rem;
          }
          .message-time {
            margin-left: 0;
          }
          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
