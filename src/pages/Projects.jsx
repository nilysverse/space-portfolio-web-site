import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import ProjectModal from '../components/ProjectModal';

const Projects = () => {
  const [modalState, setModalState] = useState({ isOpen: false, type: null, project: null });

  const handleRestrictedClick = (e, type, project) => {
    e.preventDefault();
    setModalState({ isOpen: true, type, project });
  };
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } }
  };
  
  const projects = [
    {
      title: "Trafik Kontrol Mantığı — Otomatik Sinyalizasyon Sistemi",
      description: "Sonlu durum makinesi (finite-state machine) prensiplerini kullanarak araç akışını ve güvenliği optimize eden mantık odaklı otomatik trafik sinyalizasyon sistemi. Karmaşık, çok yönlü kavşakları gerçek zamanlı sensör verileriyle yönetmek, yoğun saatlerde tıkanıklığı önemli ölçüde azaltmak ve acil durum araç geçişlerine otomatik öncelik vermek üzere tasarlandı.",
      tech: ["Java", "Mantıksal Kontrol Sistemleri", "Durum Makinesi Tasarımı"],
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=800&auto=format&fit=crop",
      status: "TAMAMLANDI / ALGORİTMİK TEMEL"
    },
    {
      title: "SkyTech — Otonom İHA Ekosistemi",
      description: "Yüksek performanslı insansız hava araçları (İHA) için gelişmiş uçuş dinamikleri ve otonom görev planlaması entegrasyonu. Dinamik engel aşma algoritmaları, gerçek zamanlı faydalı yük veri iletimi ve birden fazla dronun otonom olarak koordine olup karmaşık arama-kurtarma desenlerini icra etmesini sağlayan gelişmiş sürü zekası mantığını içerir.",
      tech: ["Python", "C++", "ROS", "MAVLink", "Uçuş Dinamikleri"],
      image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=800&auto=format&fit=crop",
      status: "AKTİF / TEKNOFEST 2026"
    },
    {
      title: "Listera — Akıllı Görev ve İş Akışı Yöneticisi",
      description: "Akıllı veri haritalaması ile kurumsal iş akışlarını önceliklendiren yüksek verimli görev yönetim sistemi. Devasa veri setlerini kesintisiz işlemek üzere tasarlandı; gerçek zamanlı işbirliği özellikleri, tahminleme modellerine dayalı otomatik öncelik sıralaması ve kurumsal sistemlerle derin entegrasyonlar barındırıyor.",
      tech: ["React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?q=80&w=800&auto=format&fit=crop",
      status: "AKTİF GELİŞTİRME"
    },
    {
      title: "Maura — Global Dijital Yaşam Tarzı Markası",
      description: "Altyapı mimarisinden ve e-ticaret entegrasyonundan kreatif yönetime kadar tam döngülü dijital marka yönetimi. Ani indirim kampanyaları sırasında oluşan muazzam trafik sıçramalarını kaldırabilen, dinamik içerik dağıtım ağları ve gelişmiş davranışsal analizlerle desteklenen kusursuz ve yüksek düzeyde optimize edilmiş global bir vitrin (storefront) sundu.",
      tech: ["E-ticaret API'leri", "Bulut Dağıtımı", "Pazarlama Analitiği", "UI/UX Tasarım"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
      status: "AKTİF / CANLI SİSTEM"
    }
  ];

  return (
    <motion.section 
      id="projects"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="page-container projects-page"
    >
      <div className="page-header">
        <h1>Görev <span style={{ color: 'var(--accent-color)' }}>Logları</span></h1>
        <p>Tamamlanmış ve devam eden projelerin detaylı raporları.</p>
      </div>

      <ProjectModal 
        isOpen={modalState.isOpen}
        type={modalState.type}
        project={modalState.project}
        onClose={() => setModalState({ isOpen: false, type: null, project: null })}
      />

      <motion.img 
        src="/satellite.png" 
        alt="Satellite" 
        className="floating-satellite"
        animate={{
          y: [-20, 20, -20],
          rotateZ: [-5, 5, -5]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="projects-grid">
        {projects.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="project-card glass-panel"
          >
            <div className="project-image">
              <div className="status-badge">{project.status}</div>
              <img src={project.image} alt={project.title} />
              <div className="image-overlay" />
            </div>
            
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              
              <div className="tech-stack">
                {project.tech.map((tech, tIdx) => (
                  <span key={tIdx} className="tech-tag">{tech}</span>
                ))}
              </div>
              
              <div className="project-links">
                <button 
                  className="link-btn"
                  onClick={(e) => handleRestrictedClick(e, 'code', project)}
                >
                  <Code size={18} /> Kaynak Kod
                </button>
                <button 
                  className="link-btn primary"
                  onClick={(e) => handleRestrictedClick(e, 'live', project)}
                >
                  <ExternalLink size={18} /> Canlı Yayın
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        .projects-page {
          padding-top: 15rem;
          margin-top: 10rem;
          padding-bottom: 8rem;
        }

        .page-header {
          margin-bottom: 4rem;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 3rem;
          z-index: 10;
          position: relative;
        }

        .project-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .project-card:hover {
          transform: translateY(-10px) scale(1.02);
        }

        .project-image {
          position: relative;
          height: 220px;
          overflow: hidden;
        }

        .project-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .project-card:hover .project-image img {
          transform: scale(1.1);
        }

        .image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, var(--bg-color), transparent);
          opacity: 0.8;
        }

        .status-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.4);
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          z-index: 2;
          backdrop-filter: blur(4px);
        }

        .project-content {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .project-content h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin: 1.5rem 0;
          margin-top: auto;
        }

        .tech-tag {
          font-size: 0.75rem;
          padding: 0.25rem 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
          color: var(--text-secondary);
        }

        .project-links {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
          border-top: 1px solid var(--glass-border);
          padding-top: 1.5rem;
        }

        .link-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem;
          background: transparent;
          color: var(--text-primary);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 0.85rem;
        }

        .link-btn:hover {
          background: rgba(255,255,255,0.1);
        }

        .link-btn.primary {
          background: rgba(59, 130, 246, 0.1);
          color: #60a5fa;
          border-color: rgba(59, 130, 246, 0.3);
        }

        .link-btn.primary:hover {
          background: rgba(59, 130, 246, 0.2);
        }

        .floating-satellite {
          position: absolute;
          top: 5%;
          right: 5%;
          width: 25vw;
          max-width: 300px;
          opacity: 0.6;
          z-index: 1;
          filter: drop-shadow(0 0 20px rgba(255,255,255,0.1));
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .projects-page {
            padding-top: 8rem;
            margin-top: 5rem;
          }
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 0 0.5rem;
          }
          .project-content {
            padding: 1.5rem;
          }
          .project-content h3 {
            font-size: 1.25rem;
          }
          .floating-satellite {
            width: 150px;
            opacity: 0.3;
          }
          .project-links {
            flex-direction: column;
          }
        }
      `}</style>
    </motion.section>
  );
};

export default Projects;
