import React, { useEffect, useRef } from 'react';

const XRayScanner = () => {
  const scannerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (scannerRef.current) {
        scannerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`);
        scannerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={scannerRef}
      className="xray-scanner"
      style={{
        '--mouse-x': `-1000px`,
        '--mouse-y': `-1000px`,
      }}
    >
      <div className="xray-blueprint-bg">
        <div className="blueprint-grid"></div>
        
        {/* Technical Circles / Radar Elements */}
        <div className="tech-circle circle-1"></div>
        <div className="tech-circle circle-2"></div>
        
        {/* Fake Code / Telemetry Data */}
        <div className="telemetry-data pos-1">
          <p>SYS.CORE.V2.44 // ACTIVE</p>
          <p>UAV_LINK_STATUS: STABLE</p>
          <p>LAT: 37.8715° N</p>
          <p>LNG: 32.4846° E</p>
          <p>ALT: 12500 MSL</p>
        </div>
        
        <div className="telemetry-data pos-2">
          <p>AUTONOMOUS_SWARM_LOG</p>
          <p>TARGET_LOCK: ACQUIRED</p>
          <p>THREAT_LEVEL: ZERO</p>
          <p>ENCRYPTION: AES-256-GCM</p>
        </div>
        
        <div className="drone-schematic">
          <svg viewBox="0 0 800 600" fill="none" stroke="rgba(14, 165, 233, 0.4)" strokeWidth="2">
            {/* Simple abstract drone / aerospace schematic */}
            <path d="M400 100 L400 500 M200 300 L600 300" strokeDasharray="5,5" />
            <circle cx="400" cy="300" r="150" strokeDasharray="10,10" />
            <circle cx="400" cy="300" r="100" />
            <path d="M400 150 L550 300 L400 450 L250 300 Z" />
            <path d="M380 280 L420 320 M420 280 L380 320" />
            <rect x="350" y="250" width="100" height="100" strokeDasharray="2,2" />
          </svg>
        </div>
      </div>

      <style>{`
        .xray-scanner {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1; /* Above background, below main content */
          pointer-events: none; /* Don't block clicks */
          
          /* The magic mask: Only show the background where the mouse is */
          -webkit-mask-image: radial-gradient(
            circle 350px at var(--mouse-x) var(--mouse-y),
            black 0%,
            transparent 100%
          );
          mask-image: radial-gradient(
            circle 350px at var(--mouse-x) var(--mouse-y),
            black 0%,
            transparent 100%
          );
        }

        .xray-blueprint-bg {
          width: 100%;
          height: 100%;
          background-color: rgba(5, 10, 25, 0.9);
          position: relative;
          overflow: hidden;
        }

        .blueprint-grid {
          position: absolute;
          inset: 0;
          background-size: 50px 50px;
          background-image: 
            linear-gradient(to right, rgba(14, 165, 233, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(14, 165, 233, 0.15) 1px, transparent 1px);
        }

        .blueprint-grid::before {
          content: '';
          position: absolute;
          inset: 0;
          background-size: 250px 250px;
          background-image: 
            linear-gradient(to right, rgba(14, 165, 233, 0.3) 2px, transparent 2px),
            linear-gradient(to bottom, rgba(14, 165, 233, 0.3) 2px, transparent 2px);
        }

        .tech-circle {
          position: absolute;
          border-radius: 50%;
          border: 1px dashed rgba(14, 165, 233, 0.5);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .circle-1 {
          width: 600px;
          height: 600px;
          animation: rotateSlow 60s linear infinite;
        }

        .circle-2 {
          width: 800px;
          height: 800px;
          border-style: dotted;
          border-width: 2px;
          animation: rotateSlow 90s linear infinite reverse;
        }

        .telemetry-data {
          position: absolute;
          font-family: 'Courier New', Courier, monospace;
          color: #0ea5e9;
          font-size: 0.85rem;
          line-height: 1.8;
          letter-spacing: 1px;
          text-shadow: 0 0 10px rgba(14, 165, 233, 0.5);
        }

        .pos-1 {
          top: 15%;
          left: 10%;
        }

        .pos-2 {
          bottom: 20%;
          right: 15%;
          text-align: right;
        }

        .drone-schematic {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 800px;
          height: 600px;
          opacity: 0.5;
        }

        @keyframes rotateSlow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @media (max-width: 768px) {
          .xray-scanner {
            display: none; /* Hide on mobile to save performance & reduce clutter */
          }
        }
      `}</style>
    </div>
  );
};

export default XRayScanner;
