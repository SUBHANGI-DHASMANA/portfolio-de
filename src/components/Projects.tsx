import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, GitHub, Spark } from "./Icons";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="projects-section section" id="projects">
      <h2 className="section-title">04. Engineering Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            key={project.slug ?? index}
            className={`glass-card project-card ${project.featured ? "featured-card" : ""}`}
          >
            <div className="project-header">
              <div className="project-title-box">
                <Spark className="project-spark-icon" size={20} />
                <div>
                  <div className="project-badges-row">
                    {project.featured && (
                      <span className="featured-badge mono-text">★ FEATURED PROJECT</span>
                    )}
                    {project.domain && (
                      <span className="domain-badge mono-text">{project.domain}</span>
                    )}
                  </div>
                  {project.slug ? (
                    <Link href={`/projects/${project.slug}`} className="project-title-link">
                      <h3 className="project-title">{project.title}</h3>
                    </Link>
                  ) : (
                    <h3 className="project-title">{project.title}</h3>
                  )}
                </div>
              </div>

              <div className="project-actions">
                {project.slug && (
                  <Link
                    href={`/projects/${project.slug}`}
                    className="case-study-btn mono-text"
                  >
                    <BookOpen size={15} />
                    <span>Case Study</span>
                    <ArrowRight size={14} />
                  </Link>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label="GitHub Repository"
                  >
                    <GitHub size={20} />
                  </a>
                )}
              </div>
            </div>

            <div className="project-metric-banner mono-text">
              <span className="metric-label">PERFORMANCE OUTCOME:</span>
              <span className="metric-val">{project.metric}</span>
            </div>

            <p className="project-desc">{project.desc}</p>

            {/* Architecture Pipeline Visual Flow */}
            <div className="project-pipeline-flow">
              <h4 className="flow-title mono-text">&gt; pipeline_lineage:</h4>
              <div className="flow-nodes-container">
                {project.pipeline.map((node, nodeIdx) => (
                  <React.Fragment key={nodeIdx}>
                    <div className="flow-node">
                      <span className="node-dot"></span>
                      <span className="node-text-label">{node}</span>
                    </div>
                    {nodeIdx < project.pipeline.length - 1 && (
                      <div className="flow-arrow">➔</div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="project-footer-row">
              <div className="project-tags">
                {project.tags.map((tag, tagIdx) => (
                  <span key={tagIdx} className="project-tag-chip">
                    {tag}
                  </span>
                ))}
              </div>

              {project.slug && (
                <Link
                  href={`/projects/${project.slug}`}
                  className="read-more-inline mono-text"
                >
                  <span>Read Architecture Deep Dive</span>
                  <ArrowRight size={15} />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .projects-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }

        .project-card {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          padding: 2.25rem;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .featured-card {
          border-color: rgba(var(--primary-rgb), 0.35);
          background: linear-gradient(180deg, rgba(var(--primary-rgb), 0.04) 0%, rgba(0, 0, 0, 0.1) 100%);
        }

        .featured-card:hover {
          border-color: var(--primary);
        }

        .project-badges-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 0.45rem;
        }

        .featured-badge {
          display: inline-block;
          font-size: 0.7rem;
          color: var(--primary);
          background: rgba(var(--primary-rgb), 0.12);
          border: 1px solid rgba(var(--primary-rgb), 0.3);
          padding: 0.2rem 0.55rem;
          border-radius: 4px;
          letter-spacing: 0.06em;
          font-weight: 600;
        }

        .domain-badge {
          display: inline-block;
          font-size: 0.7rem;
          color: var(--secondary);
          background: rgba(var(--secondary-rgb), 0.12);
          border: 1px solid rgba(var(--secondary-rgb), 0.3);
          padding: 0.2rem 0.55rem;
          border-radius: 4px;
          letter-spacing: 0.04em;
          font-weight: 600;
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .project-title-box {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          flex: 1 1 320px;
        }

        .project-spark-icon {
          color: var(--primary);
          flex-shrink: 0;
          margin-top: 0.25rem;
        }

        .project-title-link:hover .project-title {
          color: var(--primary);
        }

        .project-title {
          font-size: 1.4rem;
          font-weight: 700;
          line-height: 1.3;
          color: var(--foreground);
          transition: color 0.2s ease;
        }

        .project-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }

        .case-study-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.45rem 0.85rem;
          border-radius: 6px;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--primary);
          background: rgba(var(--primary-rgb), 0.1);
          border: 1px solid rgba(var(--primary-rgb), 0.3);
          transition: all 0.2s ease;
        }

        .case-study-btn:hover {
          background: var(--primary);
          color: #0b0f19;
          box-shadow: 0 0 14px rgba(var(--primary-rgb), 0.35);
        }

        .project-link {
          color: var(--foreground-secondary);
          transition: color 0.2s ease, transform 0.2s ease;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border);
        }

        .project-link:hover {
          color: var(--primary);
          border-color: var(--border-hover);
          transform: scale(1.05);
        }

        .project-metric-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.5rem;
          padding: 0.6rem 1rem;
          background: rgba(var(--primary-rgb), 0.06);
          border: 1px solid rgba(var(--primary-rgb), 0.15);
          border-radius: 6px;
          font-size: 0.85rem;
        }

        .metric-label {
          color: var(--foreground-secondary);
        }

        .metric-val {
          color: var(--primary);
          font-weight: 700;
        }

        .project-desc {
          font-size: 1.05rem;
          color: var(--foreground-secondary);
          line-height: 1.6;
        }

        .project-pipeline-flow {
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 1.25rem;
        }

        :global([data-theme="light"]) .project-pipeline-flow {
          background: rgba(15, 23, 42, 0.03);
        }

        .flow-title {
          font-size: 0.75rem;
          color: var(--foreground-secondary);
          margin-bottom: 0.75rem;
          letter-spacing: 0.05em;
        }

        .flow-nodes-container {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        @media (min-width: 768px) {
          .flow-nodes-container {
            flex-direction: row;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.75rem;
          }
        }

        .flow-node {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border);
          padding: 0.4rem 0.75rem;
          border-radius: 4px;
          font-size: 0.85rem;
          font-family: var(--font-mono);
          color: var(--foreground);
        }

        :global([data-theme="light"]) .flow-node {
          background: rgba(255, 255, 255, 0.75);
        }

        .node-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--primary);
          box-shadow: 0 0 6px var(--primary);
          flex-shrink: 0;
        }

        .flow-arrow {
          color: var(--foreground-secondary);
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 767px) {
          .flow-arrow {
            transform: rotate(90deg);
            width: fit-content;
            margin-left: 0.75rem;
          }
        }

        .project-footer-row {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 0.25rem;
        }

        @media (min-width: 768px) {
          .project-footer-row {
            flex-direction: row;
            align-items: flex-end;
            justify-content: space-between;
          }
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .project-tag-chip {
          font-size: 0.8rem;
          font-family: var(--font-mono);
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border);
          color: var(--foreground-secondary);
        }

        .read-more-inline {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--primary);
          flex-shrink: 0;
          transition: gap 0.2s ease, opacity 0.2s ease;
        }

        .read-more-inline:hover {
          gap: 0.65rem;
          text-decoration: underline;
        }
      `}</style>
    </section>
  );
}
