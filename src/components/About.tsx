import React from "react";
import { Terminal, Database, Brain, Cloud } from "./Icons";

export default function About() {
  return (
    <section className="about-section section" id="about">
      <h2 className="section-title">01. About Me</h2>
      
      <div className="grid-2">
        <div className="about-narrative">
          <p className="about-p">
            Hello! I am a Data Engineer with experience building scalable data platforms, LLM-based applications, 
            and autonomous agent frameworks across GCP and Databricks. With an academic background in Artificial 
            Intelligence and Data Science, I bridge raw data lakehouses with intelligent AI architectures.
          </p>
          <p className="about-p">
            My experience includes architecting Medallion Lakehouses with Change Data Capture (CDC) ingestion, 
            incremental DBT modeling (Silver entity &amp; OBT), and Gold-layer Star Schemas orchestrated via Apache Airflow. 
            On Google Cloud, I classified 2,000+ BigQuery tables into 4 lifecycle tiers to reduce storage costs by 10%, 
            deployed multi-source Slack monitoring that slashed incident time-to-detect from hours to minutes, and engineered 
            Cloud SQL-backed inventory alerting for 30+ critical SKUs.
          </p>
          <p className="about-p">
            In GenAI, I develop agentic Text-to-SQL systems using LangGraph, Gemini, and FAISS hybrid search processing 
            1K+ queries/month at 90%+ accuracy, and build enterprise customer service chatbots on Databricks utilizing RAG, 
            Unity Catalog, custom SQL UDF tool-calling, and MLflow trace logging.
          </p>
        </div>

        <div className="about-focus-grid">
          <div className="glass-card focus-card">
            <div className="focus-header">
              <Database size={24} className="focus-icon text-primary" />
              <h3 className="focus-title">Lakehouse Architecture</h3>
            </div>
            <p className="focus-desc">Designing Medallion Lakehouses (Bronze-Silver-Gold), Delta Lake, DBT incremental models, CDC ingestion, and Star Schemas.</p>
          </div>

          <div className="glass-card focus-card">
            <div className="focus-header">
              <Brain size={24} className="focus-icon text-secondary" />
              <h3 className="focus-title">Agentic AI &amp; RAG</h3>
            </div>
            <p className="focus-desc">Building LangGraph autonomous agents, Databricks RAG, Vector Search, SQL UDF tool-calling, and Text-to-SQL systems.</p>
          </div>

          <div className="glass-card focus-card">
            <div className="focus-header">
              <Cloud size={24} className="focus-icon text-primary" />
              <h3 className="focus-title">Cloud &amp; Warehousing</h3>
            </div>
            <p className="focus-desc">Optimizing BigQuery 4-tier storage lifecycles, Cloud SQL, Cloud Run microservices, and Unity Catalog governance.</p>
          </div>

          <div className="glass-card focus-card">
            <div className="focus-header">
              <Terminal size={24} className="focus-icon text-secondary" />
              <h3 className="focus-title">Pipelines &amp; Automation</h3>
            </div>
            <p className="focus-desc">Orchestrating Apache Airflow DAGs, Pub/Sub streams, real-time Slack monitoring, and n8n automated workflows.</p>
          </div>
        </div>
      </div>

      <div className="education-box glass-card">
        <h3 className="education-title mono-text">&gt; education_profile</h3>
        <div className="education-info">
          <div>
            <h4 className="education-degree">Bachelor of Technology (B.Tech.)</h4>
            <p className="education-major">Artificial Intelligence and Data Science | 2021 – 2025 | CGPA: 8.8</p>
            <p className="education-university">Guru Gobind Singh Indraprastha University, Delhi, India</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
          position: relative;
        }

        .about-p {
          font-size: 1.1rem;
          color: var(--foreground-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.8;
        }

        .about-focus-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        @media (min-width: 640px) {
          .about-focus-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .focus-card {
          padding: 1.25rem;
        }

        .focus-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .focus-title {
          font-size: 1.1rem;
          font-weight: 600;
        }

        .focus-icon {
          flex-shrink: 0;
        }

        .text-primary {
          color: var(--primary);
        }

        .text-secondary {
          color: var(--secondary);
        }

        .focus-desc {
          font-size: 0.9rem;
          color: var(--foreground-secondary);
          line-height: 1.5;
        }

        .education-box {
          margin-top: 3rem;
          border-left: 3px solid var(--primary);
        }

        .education-title {
          font-size: 1rem;
          color: var(--primary);
          margin-bottom: 1rem;
        }

        .education-degree {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .education-major {
          font-size: 1rem;
          color: var(--foreground);
          margin-bottom: 0.25rem;
        }

        .education-university {
          font-size: 0.9rem;
          color: var(--foreground-secondary);
        }
      `}</style>
    </section>
  );
}
