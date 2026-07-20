import React from "react";
import { Terminal, Database, Brain, Cloud } from "./Icons";

export default function About() {
  return (
    <section className="about-section section" id="about">
      <h2 className="section-title">01. About Me</h2>
      
      <div className="grid-2">
        <div className="about-narrative">
          <p className="about-p">
            Hello! I am a Data Engineer who loves bridging the gap between raw data infrastructure and 
            advanced artificial intelligence. With a strong academic background in Artificial Intelligence and Data Science, 
            I build high-performance data streams, robust ETL/ELT pipelines, and agentic AI systems.
          </p>
          <p className="about-p">
            My experience spans building serverless Google Cloud Platform (GCP) infrastructures, migrating legacy automation workloads from GCE virtual machines to Cloud Run microservices, and implementing automated multi-source pipeline monitors with real-time Slack alerting. I have also designed inventory tracking metrics and BigQuery snapshot lifecycle management jobs to control data warehouse billing and storage.
          </p>
          <p className="about-p">
            I approach problems through the lens of efficiency and impact: ensuring that data platforms 
            remain reliable, workflows are automated, and AI services are scalable and cost-efficient.
          </p>
        </div>

        <div className="about-focus-grid">
          <div className="glass-card focus-card">
            <div className="focus-header">
              <Database size={24} className="focus-icon text-primary" />
              <h3 className="focus-title">Data Architectures</h3>
            </div>
            <p className="focus-desc">Designing real-time clickstream processing, declarative lakeflow pipelines, and storage lifecycle workflows.</p>
          </div>

          <div className="glass-card focus-card">
            <div className="focus-header">
              <Brain size={24} className="focus-icon text-secondary" />
              <h3 className="focus-title">Agentic AI</h3>
            </div>
            <p className="focus-desc">Implementing LangGraph pipelines, vector retrievers, and Text-to-SQL agents to translate natural language into queries.</p>
          </div>

          <div className="glass-card focus-card">
            <div className="focus-header">
              <Cloud size={24} className="focus-icon text-primary" />
              <h3 className="focus-title">GCP Operations</h3>
            </div>
            <p className="focus-desc">Orchestrating Cloud Run, BigQuery, Pub/Sub, Vertex AI, and billing systems to run high-efficiency serverless code.</p>
          </div>

          <div className="glass-card focus-card">
            <div className="focus-header">
              <Terminal size={24} className="focus-icon text-secondary" />
              <h3 className="focus-title">Automation & ETL</h3>
            </div>
            <p className="focus-desc">Developing automated alerts, Slack integrations, cron scheduling, and data lineage pipelines.</p>
          </div>
        </div>
      </div>

      <div className="education-box glass-card">
        <h3 className="education-title mono-text">&gt; education_profile</h3>
        <div className="education-info">
          <div>
            <h4 className="education-degree">Bachelor of Technology (B.Tech.)</h4>
            <p className="education-major">Major in Artificial Intelligence and Data Science | CGPA: 8.8</p>
            <p className="education-university">Guru Gobind Singh Indraprastha University, Delhi</p>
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
