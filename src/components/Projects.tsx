import React from "react";
import { GitHub, Spark } from "./Icons";

type Project = {
  title: string;
  desc: string;
  metric: string;
  tags: string[];
  github: string;
  pipeline: string[]; // Steps in the data flow diagram
};

export default function Projects() {
  const projects: Project[] = [
    {
      title: "FinPulse: Retail Demand Intelligence & Markdown Optimizer",
      desc: "Engineered an automated demand intelligence pipeline on Google Cloud to accelerate transaction data ingestion and SKU risk clustering. Integrated a Gemini LLM natural language interface to simulate markdown scenarios and optimize warehouse inventory scheduling.",
      metric: "22x Processing Speedup",
      tags: ["GCP", "NVIDIA RAPIDS (cCUDF/cuML)", "BigQuery", "Scikit-Learn K-Means", "Gemini API"],
      github: "https://github.com/SUBHANGI-DHASMANA/FinPulse",
      pipeline: ["Transaction Data", "cuDF / RAPIDS Acceleration", "BigQuery Warehouse", "SKU Risk Clustering", "Gemini Interface"]
    },
    {
      title: "Realtime ClickStream Lakehouse",
      desc: "Engineered a Spark Declarative Pipeline (Lakeflow) on Databricks to process real-time clickstreams. Automated sessionization rules, applied data quality pipelines to remove bot traffic, and constructed gold delta tables for dynamic pricing models.",
      metric: "100K+ Events/Min Raw Stream",
      tags: ["Databricks Lakeflow", "Apache Spark", "Delta Lake", "Data Quality Rules", "Sessionization Engine"],
      github: "https://github.com/SUBHANGI-DHASMANA/ClickStream-Lakehouse",
      pipeline: ["Raw Click Event Stream", "Spark Stream Ingest", "Sessionization Rules", "Bot Filter (Quality Gate)", "Materialized Gold Tables"]
    }
  ];

  return (
    <section className="projects-section section" id="projects">
      <h2 className="section-title">04. Engineering Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="glass-card project-card">
            <div className="project-header">
              <div className="project-title-box">
                <Spark className="project-spark-icon" size={20} />
                <h3 className="project-title">{project.title}</h3>
              </div>
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-link" 
                aria-label="GitHub Repository"
              >
                <GitHub size={20} />
              </a>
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
                <span key={tagIdx} className="project-tag-chip">{tag}</span>
              ))}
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
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1.5rem;
        }

        .project-title-box {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .project-spark-icon {
          color: var(--primary);
          flex-shrink: 0;
        }

        .project-title {
          font-size: 1.4rem;
          font-weight: 700;
          line-height: 1.3;
          color: var(--foreground);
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

        .node-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--primary);
          box-shadow: 0 0 6px var(--primary);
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
          gap: 0.5rem;
          margin-top: 0.5rem;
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
      `}</style>
    </section>
  );
}
