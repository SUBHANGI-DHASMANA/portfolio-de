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
                      <span className="domain-badge">{project.domain}</span>
                    )}
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                </div>
              </div>

              <div className="project-actions">
                {project.slug && (
                  <Link
                    href={`/projects/${project.slug}`}
                    className="case-study-btn"
                  >
                    <BookOpen size={15} />
                    <span>Read Case Study</span>
                    <ArrowRight size={15} />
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
                    <GitHub size={18} />
                    <span>Code</span>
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

            <div className="project-tags">
              {project.tags.map((tag, tagIdx) => (
                <span key={tagIdx} className="project-tag-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .projects-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.25rem;
        }

        .project-card {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
          padding: 2rem;
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .featured-card {
          border-color: rgba(var(--primary-rgb), 0.35);
          background: var(--card-bg);
          box-shadow: 0 4px 20px rgba(var(--primary-rgb), 0.06);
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
          font-size: 0.72rem;
          color: var(--primary);
          background: rgba(var(--primary-rgb), 0.1);
          border: 1px solid rgba(var(--primary-rgb), 0.3);
          padding: 0.2rem 0.6rem;
          border-radius: 9999px;
          letter-spacing: 0.05em;
          font-weight: 600;
        }

        .domain-badge {
          display: inline-block;
          font-size: 0.75rem;
          color: var(--secondary);
          background: rgba(var(--secondary-rgb), 0.1);
          border: 1px solid rgba(var(--secondary-rgb), 0.28);
          padding: 0.2rem 0.65rem;
          border-radius: 9999px;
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

        .project-title {
          font-size: 1.4rem;
          font-weight: 700;
          line-height: 1.3;
          color: var(--foreground);
        }

        .project-actions {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex-shrink: 0;
        }

        .case-study-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.55rem 1rem;
          border-radius: 8px;
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--btn-primary-text);
          background: var(--primary);
          border: 1px solid transparent;
          box-shadow: 0 2px 10px rgba(var(--primary-rgb), 0.25);
          transition: all 0.2s ease;
        }

        .case-study-btn:hover {
          background: var(--primary-hover);
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(var(--primary-rgb), 0.35);
        }

        .project-link {
          color: var(--foreground);
          transition: all 0.2s ease;
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 0.85rem;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          background: var(--surface-subtle);
          border: 1px solid var(--tag-border);
        }

        .project-link:hover {
          color: var(--primary);
          border-color: var(--primary);
        }

        .project-metric-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.5rem;
          padding: 0.65rem 1rem;
          background: rgba(var(--primary-rgb), 0.07);
          border: 1px solid rgba(var(--primary-rgb), 0.2);
          border-radius: 8px;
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
          font-size: 1.03rem;
          color: var(--foreground-secondary);
          line-height: 1.7;
        }

        .project-pipeline-flow {
          background: var(--surface-subtle);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 1.15rem 1.25rem;
        }

        .flow-title {
          font-size: 0.78rem;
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
          background: var(--card-bg);
          border: 1px solid var(--border);
          padding: 0.42rem 0.8rem;
          border-radius: 6px;
          font-size: 0.85rem;
          font-family: var(--font-mono);
          color: var(--foreground);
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

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem;
        }

        .project-tag-chip {
          font-size: 0.82rem;
          font-weight: 500;
          font-family: var(--font-sans);
          padding: 0.35rem 0.8rem;
          border-radius: 9999px;
          background: var(--tag-bg);
          border: 1px solid var(--tag-border);
          color: var(--tag-text);
          letter-spacing: 0.01em;
        }
      `}</style>
    </section>
  );
}
