"use client";

import React, { useState } from "react";
import { Cloud, Brain, Database, Terminal } from "./Icons";

type SkillItem = {
  name: string;
  role: string;
  level: string; // e.g. "Core Development", "Infrastructure", "Integration"
};

type SkillCategory = {
  id: string;
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("data-eng");

  const categories: SkillCategory[] = [
    {
      id: "data-eng",
      title: "Data Engineering",
      icon: <Database size={18} />,
      skills: [
        { name: "Databricks", role: "Lakehouse Platforms", level: "Core Architecture" },
        { name: "Apache Spark / PySpark", role: "Distributed Processing", level: "Large Scale Analytics" },
        { name: "ETL / ELT Pipelines", role: "Batch & Stream Data Ingestion", level: "Production Flow" },
        { name: "Apache Airflow", role: "Workflow Orchestration", level: "DAG Management" },
        { name: "Delta Lake", role: "Acid Transactions / Materialized Gold Tables", level: "Storage Layer" },
        { name: "Airbyte", role: "SaaS Connector Data Syncs", level: "Ingestion Connectors" },
        { name: "N8N", role: "Visual Workflow Automations", level: "Operational Tooling" },
      ],
    },
    {
      id: "ai-llms",
      title: "AI & LLMs",
      icon: <Brain size={18} />,
      skills: [
        { name: "Agentic AI / LangGraph", role: "Stateful Agent Workflows", level: "Advanced Logic" },
        { name: "Gemini", role: "Multimodal Models integration", level: "Inference Engines" },
        { name: "RAG & Vectorless RAG", role: "Contextual Knowledge Retrieval", level: "Search Enhancements" },
        { name: "Vector DBs (FAISS, etc.)", role: "Similarity Search Indexing", level: "Retrieval Augmentation" },
        { name: "Prompt Engineering", role: "Optimizing instructions & formats", level: "Performance Optimization" },
        { name: "LangChain", role: "LLM Orchestration frameworks", level: "Chain Orchestration" },
        { name: "Guardrails & Evals", role: "Output Validation & Alignment", level: "Governance" },
      ],
    },
    {
      id: "cloud-infra",
      title: "Cloud & Infrastructure",
      icon: <Cloud size={18} />,
      skills: [
        { name: "Google Cloud Platform (GCP)", role: "Primary Cloud Provider", level: "Enterprise Tier" },
        { name: "Google Cloud Run (GCR)", role: "Serverless Microservice Deployments", level: "Scale Compute" },
        { name: "Google BigQuery", role: "Cloud Data Warehouse & Snapshots", level: "Data Lakehouse" },
        { name: "GCP Pub/Sub", role: "Streaming Event Logs Broker", level: "Message Bus" },
        { name: "Cloud Scheduler", role: "Cron Job Trigger Automations", level: "Scheduling" },
        { name: "Cloud Storage", role: "Object Lake Storage", level: "Blob Storage" },
        { name: "Vertex AI", role: "Enterprise ML Development Platform", level: "Model Deployment" },
      ],
    },
    {
      id: "languages",
      title: "Programming",
      icon: <Terminal size={18} />,
      skills: [
        { name: "Python", role: "General Scripting & ML Systems", level: "Primary Language" },
        { name: "SQL", role: "Analytical Queries & DDLs", level: "Data Modeling" },
        { name: "PySpark SQL", role: "Distributed DataFrame operations", level: "Big Data Processing" },
      ],
    },
  ];

  const currentCategory = categories.find((cat) => cat.id === activeCategory) || categories[0];

  return (
    <section className="skills-section section" id="skills">
      <h2 className="section-title">02. Technical Skillset</h2>

      <div className="skills-layout">
        {/* Navigation Tabs */}
        <div className="skills-tabs">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`skills-tab-btn ${activeCategory === category.id ? "active" : ""}`}
            >
              <span className="tab-icon">{category.icon}</span>
              <span className="tab-text">{category.title}</span>
            </button>
          ))}
        </div>

        {/* Content Pane */}
        <div className="skills-content-pane glass-card">
          <div className="pane-header">
            <span className="pane-icon">{currentCategory.icon}</span>
            <h3 className="pane-title">{currentCategory.title}</h3>
          </div>

          <div className="skills-grid">
            {currentCategory.skills.map((skill, index) => (
              <div key={index} className="skill-item-card">
                <div className="skill-main">
                  <div className="skill-name-row">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-badge mono-text">{skill.level}</span>
                  </div>
                  <p className="skill-role">{skill.role}</p>
                </div>
                <div className="skill-connector-line"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .skills-layout {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .skills-layout {
            flex-direction: row;
            align-items: flex-start;
          }
        }

        .skills-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          width: 100%;
        }

        @media (min-width: 768px) {
          .skills-tabs {
            flex-direction: column;
            width: 250px;
            flex-shrink: 0;
          }
        }

        .skills-tab-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.25rem;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 8px;
          color: var(--foreground-secondary);
          font-family: var(--font-sans);
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          width: 100%;
        }

        @media (max-width: 767px) {
          .skills-tab-btn {
            width: calc(50% - 0.25rem);
          }
        }

        @media (max-width: 480px) {
          .skills-tab-btn {
            width: 100%;
          }
        }

        .skills-tab-btn:hover {
          color: var(--foreground);
          border-color: var(--border-hover);
          background: rgba(255, 255, 255, 0.02);
        }

        .skills-tab-btn.active {
          color: var(--primary);
          border-color: var(--primary);
          background: rgba(var(--primary-rgb), 0.08);
          box-shadow: 0 0 15px rgba(var(--primary-rgb), 0.1);
        }

        .tab-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .skills-content-pane {
          flex-grow: 1;
          min-height: 400px;
          animation: fadeIn 0.3s ease;
          width: 100%;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .pane-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1.25rem;
          margin-bottom: 1.5rem;
        }

        .pane-icon {
          color: var(--primary);
          display: flex;
          align-items: center;
        }

        .pane-title {
          font-size: 1.3rem;
          font-weight: 600;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }

        @media (min-width: 640px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }

        .skill-item-card {
          position: relative;
          display: flex;
          align-items: center;
          background: rgba(0, 0, 0, 0.15);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 1rem 1.25rem;
          transition: all 0.2s ease;
        }

        .skill-item-card:hover {
          border-color: var(--border-hover);
          background: rgba(255, 255, 255, 0.01);
          transform: translateX(4px);
        }

        .skill-main {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .skill-name-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .skill-name {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--foreground);
        }

        .skill-badge {
          font-size: 0.75rem;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          border: 1px solid var(--border);
          color: var(--primary);
          background: rgba(var(--primary-rgb), 0.05);
        }

        .skill-role {
          font-size: 0.9rem;
          color: var(--foreground-secondary);
        }
      `}</style>
    </section>
  );
}
