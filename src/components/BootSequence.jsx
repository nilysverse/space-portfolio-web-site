import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BootSequence = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress bar simulation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 800); // Complete after 100% and a delay for effect
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 2;
      });
    }, 150);

    return () => {
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <motion.div 
      className="aerospace-preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.2, filter: "blur(20px)" }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      <div className="hud-container">
        {/* Rotating Rings */}
        <motion.div 
          className="hud-ring outer-ring"
          animate={{ rotateZ: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        
        <motion.div 
          className="hud-ring inner-ring"
          animate={{ rotateZ: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />

        {/* Crosshair */}
        <div className="crosshair">
          <div className="ch-line horizontal"></div>
          <div className="ch-line vertical"></div>
          <div className="ch-center"></div>
        </div>

        {/* HUD Data Corners */}
        <div className="hud-readout top-left">
          <span>SYS_CORE: {progress < 50 ? 'BOOTING' : 'ONLINE'}</span>
          <span>AVIONICS: {progress < 80 ? 'CALIBRATING' : 'LOCKED'}</span>
        </div>
        <div className="hud-readout top-right">
          <span>ALT: {Math.floor(progress * 340)} FT</span>
          <span>SPD: M {((progress / 100) * 3.2).toFixed(2)}</span>
        </div>
        <div className="hud-readout bottom-left">
          <span>SENSORS: ACTIVE</span>
          <span>TELEMETRY: {progress}%</span>
        </div>
        <div className="hud-readout bottom-right">
          <span>UPLINK: ENCRYPTED</span>
          <span style={{ color: progress === 100 ? '#10B981' : 'inherit' }}>
            STATUS: {progress === 100 ? 'GO FOR LAUNCH' : 'STANDBY'}
          </span>
        </div>

        {/* Central Display */}
        <div className="center-display">
          <div className="progress-group">
            <span className="progress-number">{progress}</span>
            <span className="progress-percent">%</span>
          </div>
          <motion.div 
            className="status-bar-container"
          >
            <div className="status-bar-fill" style={{ width: `${progress}%` }}></div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .aerospace-preloader {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: #030712;
          background-image: radial-gradient(circle at center, rgba(14, 165, 233, 0.05) 0%, #030712 100%);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Space Mono', monospace, sans-serif;
          color: #0EA5E9;
          overflow: hidden;
        }

        .hud-container {
          position: relative;
          width: 500px;
          height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hud-ring {
          position: absolute;
          border-radius: 50%;
        }

        .outer-ring {
          width: 100%;
          height: 100%;
          border: 1px solid rgba(14, 165, 233, 0.2);
          border-left: 2px solid rgba(14, 165, 233, 0.8);
          border-right: 2px solid rgba(14, 165, 233, 0.8);
          box-shadow: 0 0 40px rgba(14, 165, 233, 0.1);
        }

        .inner-ring {
          width: 85%;
          height: 85%;
          border: 2px dashed rgba(14, 165, 233, 0.4);
        }

        .crosshair {
          position: absolute;
          width: 120%;
          height: 120%;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }

        .ch-line {
          position: absolute;
          background: rgba(14, 165, 233, 0.3);
        }

        .ch-line.horizontal {
          width: 100%;
          height: 1px;
        }

        .ch-line.vertical {
          width: 1px;
          height: 100%;
        }

        .ch-center {
          width: 20px;
          height: 20px;
          border: 1px solid rgba(14, 165, 233, 0.8);
          border-radius: 50%;
          z-index: 2;
        }

        .hud-readout {
          position: absolute;
          display: flex;
          flex-direction: column;
          gap: 5px;
          font-size: 0.85rem;
          letter-spacing: 2px;
          text-shadow: 0 0 10px rgba(14, 165, 233, 0.5);
        }

        .hud-readout.top-left { top: -20px; left: -50px; }
        .hud-readout.top-right { top: -20px; right: -50px; text-align: right; }
        .hud-readout.bottom-left { bottom: -20px; left: -50px; }
        .hud-readout.bottom-right { bottom: -20px; right: -50px; text-align: right; }

        .center-display {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .progress-group {
          display: flex;
          align-items: baseline;
          margin-bottom: 10px;
          text-shadow: 0 0 20px rgba(14, 165, 233, 0.8);
        }

        .progress-number {
          font-size: 4rem;
          font-weight: bold;
          line-height: 1;
        }

        .progress-percent {
          font-size: 1.5rem;
          margin-left: 5px;
          font-weight: normal;
        }

        .status-bar-container {
          width: 150px;
          height: 4px;
          background: rgba(14, 165, 233, 0.1);
          border-radius: 2px;
          overflow: hidden;
        }

        .status-bar-fill {
          height: 100%;
          background: #0EA5E9;
          box-shadow: 0 0 10px #0EA5E9;
          transition: width 0.1s linear;
        }

        @media (max-width: 768px) {
          .hud-container {
            width: 300px;
            height: 300px;
          }
          .hud-readout {
            font-size: 0.7rem;
          }
          .hud-readout.top-left { top: -30px; left: 0; }
          .hud-readout.top-right { top: -30px; right: 0; }
          .hud-readout.bottom-left { bottom: -30px; left: 0; }
          .hud-readout.bottom-right { bottom: -30px; right: 0; }
        }
      `}</style>
    </motion.div>
  );
};

export default BootSequence;
