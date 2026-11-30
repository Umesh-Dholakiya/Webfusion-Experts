import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import SectionHeader from './SectionHeader';
import { projectsData, projectCategories } from '../data/projects';

const PortfolioSection = ({ isFullPage = false, limit = 6, hideHeader = false }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter projects by category when on full portfolio page, or slice first 6 on home page
  const filteredProjects = isFullPage
    ? (activeCategory === 'All' ? projectsData : projectsData.filter(p => p.category === activeCategory))
    : projectsData.slice(0, limit);

  return (
    <section
      className="section-padding position-relative"
      style={{ background: '#0b0b0b' }}
      id="portfolio"
    >
      <style>{`
        .portfolio-card {
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          overflow: hidden;
          background: #141414;
          transition: all 0.35s ease;
          position: relative;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .portfolio-card:hover {
          border-color: #f57c00;
          box-shadow: 0 10px 30px rgba(245, 124, 0, 0.18);
          transform: translateY(-4px);
        }
        .portfolio-img-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #1a1a1a;
        }
        .portfolio-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .portfolio-card:hover .portfolio-card-img {
          transform: scale(1.05);
        }
        .portfolio-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(11, 11, 11, 0.8);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(245, 124, 0, 0.4);
          color: #f57c00;
          font-size: 0.72rem;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 50px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          z-index: 2;
        }
        .portfolio-category-btn {
          padding: 8px 22px;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: transparent;
          color: #888;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .portfolio-category-btn:hover {
          color: #fff;
          border-color: rgba(245, 124, 0, 0.4);
          background: rgba(245, 124, 0, 0.08);
        }
        .portfolio-category-btn.active {
          background: linear-gradient(135deg, #f57c00, #ff9800);
          color: #fff;
          border-color: #f57c00;
          box-shadow: 0 4px 15px rgba(245, 124, 0, 0.3);
        }
      `}</style>

      <div className="container position-relative" style={{ zIndex: 2 }}>
        {/* Section Header */}
        {!hideHeader && (
          <SectionHeader
            label="SELECTED WORK"
            title="Our <span>Selected Work</span>"
            subtitle="A showcase of websites, digital experiences, and scalable solutions built by WebFusion Experts."
          />
        )}

        {/* Category Filters (Visible on Project/Portfolio page) */}
        {isFullPage && (
          <motion.div
            className="d-flex flex-wrap justify-content-center gap-2 mb-5"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`portfolio-category-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        )}

        {/* Projects Grid */}
        <div className="row g-4" style={{ marginTop: hideHeader && !isFullPage ? '-2rem' : '0' }}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                className="col-lg-4 col-md-6 col-12"
                layout
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <div className="portfolio-card">
                  {/* Image Wrapper */}
                  <div className="portfolio-img-wrapper">
                    <span className="portfolio-badge">{project.category}</span>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="portfolio-card-img"
                      loading="lazy"
                    />
                  </div>

                  {/* Small Data Information Block */}
                  <div className="p-4 d-flex flex-column flex-grow-1" style={{ background: '#111' }}>
                    <h4
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: '1.15rem',
                        fontWeight: 600,
                        color: '#fff',
                        marginBottom: '0.45rem'
                      }}
                    >
                      {project.title}
                    </h4>
                    <p
                      style={{
                        color: '#888',
                        fontSize: '0.85rem',
                        lineHeight: 1.6,
                        marginBottom: '1rem',
                        flexGrow: 1
                      }}
                    >
                      {project.description}
                    </p>
                    <div className="d-flex flex-wrap gap-2 pt-2 border-top border-secondary border-opacity-10">
                      {project.tech && project.tech.map((t, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: '0.72rem',
                            padding: '3px 10px',
                            borderRadius: '50px',
                            background: 'rgba(245, 124, 0, 0.1)',
                            border: '1px solid rgba(245, 124, 0, 0.25)',
                            color: '#f57c00'
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All Projects Button (Visible on Dashboard / Home Page) */}
        {!isFullPage && (
          <motion.div
            className="text-center mt-5 pt-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/portfolio"
              className="btn-premium d-inline-flex align-items-center gap-2"
              style={{ textDecoration: 'none', padding: '14px 36px', fontSize: '1rem' }}
            >
              <span>View All Projects</span>
              <FaArrowRight />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default PortfolioSection;
