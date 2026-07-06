import React from 'react';
import { motion } from 'framer-motion';
import { Code, Layout, Database, Shield, Cpu, Layers, Zap, Terminal, ChevronRight } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Çekirdek Diller ve Algoritmik Mimariler",
      icon: <Code size={20} />,
      skills: [
        "Java (OOP & JVM Tuning)",
        "Python (AI, ML & Scikit-learn)",
        "C++ (Embedded Systems, STL)",
        "SQL, Data Structures & Algo",
        "Bash Scripting"
      ]
    },
    {
      title: "Frontend ve İnteraktif Arayüz",
      icon: <Zap size={20} />,
      skills: [
        "React, Next.js, TypeScript",
        "Tailwind CSS, Framer Motion",
        "Three.js & React Three Fiber",
        "WebGL, GSAP (Advanced Animation)"
      ]
    },
    {
      title: "Arka Plan (Backend) ve Bulut",
      icon: <Database size={20} />,
      skills: [
        "Supabase, PostgreSQL, Firebase",
        "RESTful & GraphQL APIs",
        "Git/GitHub, Cloud Deployment",
        "CI/CD Pipeline, Docker"
      ]
    },
    {
      title: "Uzmanlık ve Savunma Odaklı",
      icon: <Terminal size={20} />,
      skills: [
        "Siber Güvenlik (Pen Testing)",
        "Otonom Robotik Sistemler (ROS)",
        "İHA Kontrol (Flight Dynamics)",
        "Haberleşme (UART, SPI, I2C)"
      ]
    },
    {
      title: "Operasyonel Strateji, Liderlik",
      icon: <Layers size={20} />,
      skills: [
        "Robotik ve Yazılım Kulübü Yön.",
        "Agile Proje Yönetimi (Scrum)",
        "System Architecture Design",
        "Teknik Dokümantasyon & Takım"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.section 
      id="skills"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
      className="page-container skills-page"
    >
      <div className="page-header">
        <div className="system-badge">
          <span className="pulse-dot"></span> HARDWARE_SCAN // COMPLETE
        </div>
        <motion.h1 variants={itemVariants}>Sistem <span className="text-glow" style={{ display: 'inline-block' }}>Yetkinlikleri</span></motion.h1>
        <motion.p variants={itemVariants}>Sensörler kalibre edildi, tüm yetenek modülleri devrede. İşte teknik donanımım.</motion.p>
      </div>

      <motion.img 
        src="/astronaut.png" 
        alt="Floating Astronaut" 
        className="skills-astronaut"
        animate={{ y: [-20, 20, -20], rotateZ: [-2, 2, -2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="skills-grid">
        {skillCategories.map((category, idx) => (
          <motion.div key={idx} variants={itemVariants} className="skill-card">
            <div className="card-header">
              <div className="icon-box">
                {category.icon}
              </div>
              <h3 className="card-title">{category.title}</h3>
            </div>
            <div className="skills-list">
              {category.skills.map((skill, sIdx) => (
                <div key={sIdx} className="skill-item">
                  <ChevronRight size={14} className="bullet-icon" />
                  <span className="skill-name">{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        .skills-page {
          padding-bottom: 6rem;
          position: relative;
        }

        .skills-astronaut {
          position: absolute;
          right: 30%;
          top: -280px;
          width: 600px;
          opacity: 0.6;
          z-index: 1; /* Behind cards */
          pointer-events: none;
          filter: drop-shadow(0 0 50px rgba(14, 165, 233, 0.5));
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

        .text-glow {
          color: transparent;
          -webkit-text-stroke: 1px rgba(14, 165, 233, 0.9);
          text-shadow: 0 0 20px rgba(14, 165, 233, 0.6);
        }

        .page-header {
          margin-bottom: 3rem;
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
          position: relative;
          z-index: 2;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .page-header h1 {
          font-size: 3rem;
          line-height: 1.2;
        }

        /* COMPACT GRID LAYOUT */
        .skills-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.5rem;
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
        }

        .skill-card {
          flex: 1 1 340px;
          max-width: 450px;
          background: linear-gradient(145deg, rgba(14, 165, 233, 0.05) 0%, rgba(5, 5, 10, 0.6) 100%);
          border: 1px solid rgba(14, 165, 233, 0.15);
          border-top: 2px solid rgba(14, 165, 233, 0.4);
          padding: 1.75rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .skill-card:hover {
          transform: translateY(-4px);
          border-color: rgba(14, 165, 233, 0.4);
          box-shadow: 0 10px 30px rgba(0,0,0,0.5), inset 0 0 20px rgba(14, 165, 233, 0.1);
        }

        /* Subtle glowing corner accent */
        .skill-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 30px; height: 30px;
          background: radial-gradient(circle at top left, rgba(14, 165, 233, 0.3), transparent 70%);
          pointer-events: none;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid rgba(14, 165, 233, 0.1);
          padding-bottom: 1rem;
        }

        .icon-box {
          background: rgba(14, 165, 233, 0.1);
          width: 42px; height: 42px;
          border-radius: 8px;
          display: flex; 
          align-items: center; 
          justify-content: center;
          border: 1px solid rgba(14, 165, 233, 0.2);
          color: #0ea5e9;
          box-shadow: inset 0 0 10px rgba(14, 165, 233, 0.1);
        }

        .card-title {
          font-size: 1.05rem;
          color: #f8fafc;
          font-weight: 600;
          letter-spacing: 0.5px;
          line-height: 1.3;
        }

        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .skill-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          transition: transform 0.2s ease;
        }

        .skill-item:hover {
          transform: translateX(4px);
        }

        .bullet-icon {
          color: #0ea5e9;
          filter: drop-shadow(0 0 5px #0ea5e9);
          flex-shrink: 0;
          margin-top: 3px;
        }

        .skill-name {
          color: #cbd5e1;
          font-size: 0.95rem;
          font-family: 'Courier New', Courier, monospace;
          font-weight: 500;
          line-height: 1.4;
        }

        .skill-item:hover .skill-name {
          color: #fff;
          text-shadow: 0 0 8px rgba(14, 165, 233, 0.6);
        }

        @media (max-width: 768px) {
          .skills-astronaut {
            width: 250px;
            top: -40px;
            right: 0;
            opacity: 0.3;
          }
          .page-header h1 {
            font-size: 2.2rem;
          }
          .skills-grid {
            gap: 1rem;
            padding: 0 0.5rem;
          }
          .skill-card {
            flex: 1 1 100%;
            max-width: 100%;
            min-width: 0;
            padding: 1.25rem;
          }
        }
      `}</style>
    </motion.section>
  );
};

export default Skills;
