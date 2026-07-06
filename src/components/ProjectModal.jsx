import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal, Activity, Lock, Shield, Server } from 'lucide-react';

// --- Terminal Simulator ---
const TerminalSimulator = ({ project }) => {
  const [lines, setLines] = useState([]);
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const bootSequence = [
      "INITIATING SECURE CONNECTION...",
      "BYPASSING FIREWALL...",
      "ACCESS GRANTED.",
      "DECRYPTING ARCHIVE: " + project.title.toUpperCase(),
      "----------------------------------------",
    ];

    const codeSnippets = [
      "PINGING SECURE CODE VAULT...",
      "REPOSITORY FOUND.",
      `FETCHING METADATA FOR: ${project.title}`,
      "CHECKING ACCESS CONTROL LISTS (ACL)...",
      "[ERROR] 403_FORBIDDEN",
      "REASON: REPOSITORY IS CLASSIFIED / PRIVATE.",
      "",
      "Please contact the system administrator to request source code access.",
      "Connection terminated by remote host."
    ];

    let currentLines = [];
    let index = 0;

    const addBootLine = () => {
      if (index < bootSequence.length) {
        currentLines.push(bootSequence[index]);
        setLines([...currentLines]);
        index++;
        setTimeout(addBootLine, Math.random() * 300 + 100);
      } else {
        setTimeout(() => {
          setIsBooting(false);
          startCodeStream();
        }, 500);
      }
    };

    let codeIndex = 0;
    const startCodeStream = () => {
      const interval = setInterval(() => {
        if (codeIndex < codeSnippets.length) {
          currentLines.push(codeSnippets[codeIndex]);
          setLines([...currentLines]);
          codeIndex++;
        } else {
          // Terminal blinking cursor effect at the end
        }
      }, 200);
      return () => clearInterval(interval);
    };

    addBootLine();
  }, [project]);

  return (
    <div className="terminal-container">
      <div className="terminal-header">
        <Terminal size={14} />
        <span>SECURE_SHELL // {project.title.substring(0, 15)}...</span>
        <div className="terminal-status"><Lock size={12} /> ENCRYPTED</div>
      </div>
      <div className="terminal-body">
        {lines.map((line, i) => (
          <div key={i} className="terminal-line">{line}</div>
        ))}
        <div className="terminal-cursor" />
      </div>
    </div>
  );
};

// --- Radar Simulator ---
const RadarSimulator = ({ project }) => {
  const canvasRef = useRef(null);
  const [telemetry, setTelemetry] = useState({ ping: 12, load: 45 });

  useEffect(() => {
    // Random telemetry updates
    const tInterval = setInterval(() => {
      setTelemetry({
        ping: Math.floor(Math.random() * 20 + 12),
        load: Math.floor(Math.random() * 15 + 40)
      });
    }, 2000);
    return () => clearInterval(tInterval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let angle = 0;

    // Dots representing active "nodes"
    const nodes = Array.from({ length: 8 }).map(() => ({
      angle: Math.random() * Math.PI * 2,
      distance: Math.random() * 80 + 20,
      opacity: 0,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const radius = 100;

      // Draw grid
      ctx.strokeStyle = "rgba(14, 165, 233, 0.2)";
      ctx.lineWidth = 1;
      
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (radius / 3) * i, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.moveTo(cx, cy - radius);
      ctx.lineTo(cx, cy + radius);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy);
      ctx.lineTo(cx + radius, cy);
      ctx.stroke();

      // Draw sweep
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, 0, -Math.PI / 4, true);
      ctx.lineTo(0, 0);
      
      const gradient = ctx.createLinearGradient(0, 0, radius * Math.cos(-Math.PI/8), radius * Math.sin(-Math.PI/8));
      gradient.addColorStop(0, "rgba(14, 165, 233, 0.6)");
      gradient.addColorStop(1, "rgba(14, 165, 233, 0)");
      ctx.fillStyle = gradient;
      ctx.fill();
      
      // Sweep leading edge
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.lineTo(radius, 0);
      ctx.strokeStyle = "rgba(14, 165, 233, 1)";
      ctx.stroke();
      
      ctx.restore();

      // Nodes
      nodes.forEach(node => {
        const sweepAngleNorm = (angle % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const nodeAngleNorm = (node.angle % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        
        let diff = sweepAngleNorm - nodeAngleNorm;
        if (diff < 0) diff += Math.PI * 2;

        if (diff > 0 && diff < 0.2) {
          node.opacity = 1; 
        } else {
          node.opacity = Math.max(0, node.opacity - 0.02); 
        }

        if (node.opacity > 0) {
          const nx = cx + Math.cos(node.angle) * node.distance;
          const ny = cy + Math.sin(node.angle) * node.distance;
          
          ctx.beginPath();
          ctx.arc(nx, ny, 3, 0, Math.PI*2);
          ctx.fillStyle = `rgba(14, 165, 233, ${node.opacity})`;
          ctx.fill();
          ctx.shadowBlur = 10;
          ctx.shadowColor = "#0ea5e9";
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      angle += 0.03;
      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="radar-container">
      <div className="radar-header">
        <Activity size={14} className="text-blue-400" />
        <span>LIVE TELEMETRY // {project.title.substring(0, 15)}...</span>
        <span className="live-badge"><div className="pulse-dot"/> LIVE</span>
      </div>
      
      <div className="radar-body">
        <div className="radar-visual">
          <canvas ref={canvasRef} width={220} height={220} className="radar-canvas" />
        </div>
        
        <div className="telemetry-stats">
          <div className="stat-box">
            <span className="stat-label">UPLINK PING</span>
            <span className="stat-value">{telemetry.ping}ms</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">PACKET LOSS</span>
            <span className="stat-value">0.00%</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">ACTIVE NODES</span>
            <span className="stat-value text-blue-400">8 DIRECT</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">SERVER LOAD</span>
            <span className="stat-value">{telemetry.load}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- Main Modal Wrapper ---
const ProjectModal = ({ isOpen, onClose, project, type }) => {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div 
          className="modal-content glass-panel interactive"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
          
          <div className="modal-inner">
            <div className="modal-title-bar">
              {type === 'code' ? <Shield className="text-red-400" size={28} /> : <Server className="text-blue-400" size={28} />}
              <h2>{type === 'code' ? "SOURCE CODE ARCHIVE" : "SYSTEM DASHBOARD"}</h2>
            </div>
            
            <p className="modal-desc">
              {type === 'code' 
                ? "WARNING: You are accessing highly classified source materials. Data stream is heavily encrypted."
                : "Establishing direct uplink to active deployment servers. Real-time metrics streaming."}
            </p>

            <div className="simulator-wrapper">
              {type === 'code' ? <TerminalSimulator project={project} /> : <RadarSimulator project={project} />}
            </div>
          </div>
        </motion.div>
      </div>
      
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(5, 5, 10, 0.8);
          backdrop-filter: blur(8px);
          z-index: 100000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }

        .modal-content {
          width: 100%;
          max-width: 800px;
          border: 1px solid rgba(14, 165, 233, 0.2);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 20px rgba(14, 165, 233, 0.1);
          position: relative;
        }

        .modal-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(255, 255, 255, 0.1);
          border: none;
          color: #fff;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 10;
        }

        .modal-close:hover {
          background: rgba(239, 68, 68, 0.5);
          transform: rotate(90deg);
        }

        .modal-inner {
          padding: 2.5rem;
        }

        .modal-title-bar {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .modal-title-bar h2 {
          font-family: 'Courier New', Courier, monospace;
          font-size: 1.5rem;
          letter-spacing: 2px;
          color: #f8fafc;
          margin: 0;
        }

        .modal-desc {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-bottom: 2rem;
        }

        /* Terminal Styles */
        .terminal-container {
          background: #05050A;
          border: 1px solid #1e293b;
          border-radius: 8px;
          overflow: hidden;
          font-family: 'Courier New', Courier, monospace;
          box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.8);
        }

        .terminal-header {
          background: #0f172a;
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-bottom: 1px solid #1e293b;
          font-size: 0.8rem;
          color: #94a3b8;
        }

        .terminal-status {
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #ef4444;
          font-weight: bold;
        }

        .terminal-body {
          padding: 1.5rem;
          height: 300px;
          overflow-y: auto;
          color: #22c55e;
          font-size: 0.9rem;
          line-height: 1.5;
          text-shadow: 0 0 5px rgba(34, 197, 94, 0.4);
          position: relative;
        }

        .terminal-body::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(transparent 50%, rgba(0, 0, 0, 0.25) 50%);
          background-size: 100% 4px;
          pointer-events: none;
          z-index: 10;
        }

        .terminal-cursor {
          display: inline-block;
          width: 8px;
          height: 15px;
          background: #22c55e;
          animation: terminal-blink 1s infinite;
          vertical-align: middle;
          margin-left: 5px;
        }

        @keyframes terminal-blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }

        /* Radar Styles */
        .radar-container {
          background: rgba(15, 23, 42, 0.4);
          border: 1px solid rgba(14, 165, 233, 0.2);
          border-radius: 8px;
          padding: 1.5rem;
        }

        .radar-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: 'Courier New', Courier, monospace;
          color: #94a3b8;
          font-size: 0.85rem;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px dashed rgba(14, 165, 233, 0.2);
        }

        .live-badge {
          margin-left: auto;
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
          padding: 4px 10px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: bold;
          font-size: 0.75rem;
        }

        .pulse-dot {
          width: 6px; height: 6px;
          background: #22c55e;
          border-radius: 50%;
          animation: terminal-blink 1s infinite;
        }

        .radar-body {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4rem;
        }

        .radar-visual {
          width: 240px; height: 240px;
          background: #05050A;
          border-radius: 50%;
          border: 2px solid rgba(14, 165, 233, 0.3);
          box-shadow: 0 0 30px rgba(14, 165, 233, 0.1);
          display: flex; align-items: center; justify-content: center;
          position: relative;
        }

        .radar-visual::before {
          content: ''; position: absolute;
          width: 10px; height: 10px;
          background: #0ea5e9; border-radius: 50%;
          box-shadow: 0 0 10px #0ea5e9;
        }

        .telemetry-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .stat-box {
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(14, 165, 233, 0.1);
          padding: 1rem;
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          min-width: 140px;
        }

        .stat-label {
          font-size: 0.75rem;
          color: #94a3b8;
          font-family: 'Courier New', Courier, monospace;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: bold;
          color: #f8fafc;
        }

        @media (max-width: 768px) {
          .radar-body {
            flex-direction: column;
            gap: 2rem;
          }
        }
      `}</style>
    </AnimatePresence>
  );
};

export default ProjectModal;
