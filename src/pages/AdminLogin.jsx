import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, KeyRound, Terminal as TerminalIcon, ArrowLeft } from 'lucide-react';
import Background from '../components/Background';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationAnswer, setVerificationAnswer] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [error, setError] = useState('');
  const [isSetupMode, setIsSetupMode] = useState(false);
  const navigate = useNavigate();

  const generateMathQuestion = () => {
    const operations = ['+', '-', '*'];
    const op = operations[Math.floor(Math.random() * operations.length)];
    let num1, num2, answer, questionText;

    if (op === '+') {
      num1 = Math.floor(Math.random() * 50) + 10;
      num2 = Math.floor(Math.random() * 50) + 10;
      answer = num1 + num2;
      questionText = `Yörünge İrtifa Hesaplaması: ${num1} + ${num2} = ?`;
    } else if (op === '-') {
      num1 = Math.floor(Math.random() * 50) + 50;
      num2 = Math.floor(Math.random() * 50) + 1;
      answer = num1 - num2;
      questionText = `Yakıt Tüketim Analizi: ${num1} - ${num2} = ?`;
    } else {
      num1 = Math.floor(Math.random() * 10) + 2;
      num2 = Math.floor(Math.random() * 10) + 2;
      answer = num1 * num2;
      questionText = `İtme Kuvveti Katsayısı: ${num1} * ${num2} = ?`;
    }
    
    return { q: questionText, a: answer.toString() };
  };

  useEffect(() => {
    // Rastgele bir matematik sorusu oluştur
    setCurrentQuestion(generateMathQuestion());

    // Sistemde önceden kayıtlı bir admin var mı kontrol et
    const creds = localStorage.getItem('admin_credentials');
    if (!creds) {
      setIsSetupMode(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Doğrulama kontrolü
    const isAnswerCorrect = currentQuestion.a === verificationAnswer.trim();

    if (!isAnswerCorrect) {
      setError('SECURITY OVERRIDE: Doğrulama yanıtı başarısız.');
      setTimeout(() => setError(''), 3000);
      return;
    }
    
    if (isSetupMode) {
      const newCreds = { email, password };
      localStorage.setItem('admin_credentials', JSON.stringify(newCreds));
      localStorage.setItem('isAdminLoggedIn', 'true');
      navigate('/admin/dashboard');
    } else {
      // Mevcut Admin Girişi
      const creds = JSON.parse(localStorage.getItem('admin_credentials'));
      if (creds && creds.email === email && creds.password === password) {
        localStorage.setItem('isAdminLoggedIn', 'true');
        navigate('/admin/dashboard');
      } else {
        setError('AUTHORIZATION FAILED: E-posta veya şifre hatalı.');
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  return (
    <div className="admin-login-page">
      <Background />
      <div className="overlay-content">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-panel terminal-container"
        >
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot bg-red-500"></span>
              <span className="dot bg-yellow-500"></span>
              <span className="dot bg-green-500"></span>
            </div>

            <button 
              type="button"
              className="back-icon-btn" 
              onClick={() => navigate('/')}
              title="Return to Base"
            >
              <ArrowLeft size={16} />
            </button>

            <span className="terminal-title">
              {isSetupMode ? 'AEROSPACE_COMMAND_SETUP' : 'AEROSPACE_COMMAND_LOGIN'}
            </span>
          </div>

          <div className="terminal-body">
            <div className="prompt-line">
              <span className="prompt-symbol">&gt;</span>
              <span className="typing-text">
                {isSetupMode ? 'INITIATE_FIRST_TIME_SETUP...' : 'AWAITING_CREDENTIALS...'}
              </span>
            </div>

            {isSetupMode && (
              <div className="setup-warning">
                <ShieldAlert size={18} />
                <span>NO COMMANDER DETECTED. REGISTER YOUR CREDENTIALS NOW.</span>
              </div>
            )}

            <form className="admin-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <label>COMMANDER_EMAIL</label>
                <input 
                  type="email" 
                  className="terminal-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="commander@space.com"
                  required
                />
              </div>

              <div className="input-group">
                <label>PASSWORD</label>
                <input 
                  type="password" 
                  className="terminal-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="security-prompt">
                <KeyRound size={20} className="security-icon" />
                <span className="security-text">
                  {currentQuestion ? currentQuestion.q : "Yükleniyor..."}
                </span>
              </div>
              <input 
                type="text" 
                className="terminal-input access-input" 
                value={verificationAnswer}
                onChange={(e) => setVerificationAnswer(e.target.value)}
                placeholder="Yanıtınız..."
                required
              />

              {error && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="error-message"
                >
                  {error}
                </motion.div>
              )}

              <button type="submit" className="tactical-btn login-btn">
                {isSetupMode ? 'REGISTER COMMANDER' : 'AUTHENTICATE'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      <style>{`
        .admin-login-page {
          min-height: 100vh;
          background-color: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .overlay-content {
          position: relative;
          z-index: 10;
          width: 100%;
          display: flex;
          justify-content: center;
          padding: 2rem;
        }

        .terminal-container {
          width: 100%;
          max-width: 600px;
          background: rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(59, 130, 246, 0.3);
          box-shadow: 0 0 40px rgba(59, 130, 246, 0.2);
          backdrop-filter: blur(24px);
        }

        .terminal-header {
          display: flex;
          align-items: center;
          padding: 1rem 1.5rem;
          background: rgba(0, 0, 0, 0.6);
          border-bottom: 1px solid rgba(59, 130, 246, 0.3);
          gap: 1rem;
        }

        .terminal-dots {
          display: flex;
          gap: 8px;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .bg-red-500 { background-color: #ef4444; }
        .bg-yellow-500 { background-color: #eab308; }
        .bg-green-500 { background-color: #22c55e; }

        .back-icon-btn {
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.3);
          color: #60a5fa;
          border-radius: 4px;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s;
        }

        .back-icon-btn:hover {
          background: rgba(59, 130, 246, 0.3);
          color: #fff;
          border-color: #60a5fa;
        }

        .terminal-title {
          margin-left: auto;
          color: #60a5fa;
          font-family: monospace;
          font-size: 0.9rem;
          letter-spacing: 2px;
        }

        .terminal-body {
          padding: 3rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .prompt-line {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.5rem;
        }

        .prompt-symbol {
          color: #3b82f6;
          font-weight: bold;
          font-size: 1.5rem;
        }

        .typing-text {
          color: #60a5fa;
          font-family: monospace;
          font-size: 1.2rem;
          letter-spacing: 2px;
          text-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }

        .setup-warning {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #eab308;
          background: rgba(234, 179, 8, 0.1);
          padding: 1rem;
          border-left: 4px solid #eab308;
          font-family: monospace;
          font-size: 0.9rem;
        }

        .admin-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .input-group label {
          color: #94a3b8;
          font-family: monospace;
          font-size: 0.9rem;
          letter-spacing: 1px;
        }

        .terminal-input {
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(59, 130, 246, 0.4);
          color: #60a5fa;
          font-family: monospace;
          font-size: 1.2rem;
          padding: 1rem;
          border-radius: 8px;
          outline: none;
          transition: all 0.3s;
        }

        .terminal-input::placeholder {
          color: rgba(96, 165, 250, 0.3);
        }

        .terminal-input:focus {
          border-color: #3b82f6;
          box-shadow: inset 0 0 15px rgba(59, 130, 246, 0.2), 0 0 20px rgba(59, 130, 246, 0.4);
        }

        .security-prompt {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
          padding: 1rem;
          border-left: 4px solid #ef4444;
          font-family: monospace;
          font-size: 0.9rem;
          margin-top: 1rem;
        }

        .access-input {
          border-color: #ef4444;
          color: #ef4444;
          letter-spacing: 1px;
        }

        .access-input:focus {
          border-color: #ef4444;
          box-shadow: inset 0 0 15px rgba(239, 68, 68, 0.2), 0 0 20px rgba(239, 68, 68, 0.4);
        }

        .tactical-btn {
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid #3b82f6;
          color: #60a5fa;
          padding: 1.2rem 2.5rem;
          font-family: monospace;
          font-weight: bold;
          font-size: 1.2rem;
          border-radius: 8px;
          letter-spacing: 2px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          text-transform: uppercase;
          box-shadow: 0 0 15px rgba(59, 130, 246, 0.2);
          margin-top: 1rem;
        }

        .tactical-btn:hover {
          background: rgba(59, 130, 246, 0.3);
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.5);
          transform: translateY(-3px);
          border-color: #fff;
          color: #fff;
        }

        .error-message {
          color: #ef4444;
          font-family: monospace;
          text-align: center;
          padding: 1rem;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid #ef4444;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;
