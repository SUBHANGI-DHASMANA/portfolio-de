"use client";

import React, { useState } from "react";
import { Calendar } from "./Icons";

type Job = {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  inputs: string[];
  transformations: string[];
  outputs: string[];
};

export default function Experience() {
  const [selectedJob, setSelectedJob] = useState("fitelo-ce");

  const jobs: Job[] = [
    {
      id: "fitelo-ce",
      company: "Fitelo",
      location: "Gurugram",
      role: "Customer Engineering",
      period: "Dec 2025 – Present",
      inputs: ["BigQuery", "Google Cloud Run (GCR)", "GCP Billing API", "Google Compute Engine (GCE)", "Slack API", "Google Sheets API"],
      transformations: [
        "Classified massive warehouse tables into four distinct lifecycle tiers (Hot, Nearline, Cold, Archive) using historical usage metrics to optimize storage costs.",
        "Executed automated database cleanups and point-in-time snapshots, integrating daily GCP billing reports to automatically flag and alert on spending anomalies.",
        "Designed and deployed an automated multi-source monitoring ecosystem that scans pipeline health and triggers instant Slack alerts for BigQuery table update delays, GCR job failures, and Google Sheets data integrity errors.",
        "Architected an inventory alerting system that monitors warehouse stock levels, categorizes SKU risk levels (OK, Watch, Critical, Out of Stock), and routes automated Slack notifications to streamline inventory replenishment.",
        "Streamlined backend operations by migrating legacy server-based automation scripts from GCE virtual instances to serverless Google Cloud Run microservices."
      ],
      outputs: [
        "Minimized pipeline downtime via real-time Slack incident alert triggers.",
        "Reduced warehouse operational overhead and storage costs through automated lifecycle management.",
        "Improved stock replenishment efficiency by transitioning manually tracked sheets to automated stock alerts."
      ]
    },
    {
      id: "fitelo-intern",
      company: "Fitelo",
      location: "Gurugram",
      role: "Data Engineer Intern",
      period: "May 2025 – Nov 2025",
      inputs: ["LangGraph", "Gemini LLM", "FAISS Vector Store", "BigQuery", "Google Cloud Run", "Pub/Sub", "Cloud Scheduler"],
      transformations: [
        "Engineered an agentic Text-to-SQL system utilizing LangGraph state machines, Gemini models, and FAISS similarity retriever to convert natural language queries into optimized SQL.",
        "Created optimized SQL compilations that simplified data retrieval and query complexity for the corporate sales pipeline.",
        "Built and maintained batch and streaming data pipelines to automate data ingestion from multiple platform sources using GCP Pub/Sub, Cloud Run services, and Cloud Scheduler triggers."
      ],
      outputs: [
        "Accelerated data retrieval times for the sales pipeline analytics team.",
        "Eliminated manual scripting bottlenecks by building self-healing serverless streaming pipelines."
      ]
    },
    {
      id: "google-intern",
      company: "Google",
      location: "Bangalore",
      role: "Customer Engineering Intern",
      period: "June 2024 – Aug 2024",
      inputs: ["Vertex AI", "Google AI API", "Next.js", "Serverless Functions", "Cloud Storage"],
      transformations: [
        "Collaborated with the Google AI product team to build a Generative AI Marketing Video Production tool.",
        "Designed the system flow allowing small businesses and organizations to automatically convert text inputs into completed marketing videos in 2-4 minutes.",
        "Implemented a scalable, cost-efficient pay-per-use architecture model based on Rs.100 (~$1.20) per video runtime."
      ],
      outputs: [
        "Reduced production costs by up to 90% compared to professional video editing software.",
        "Built infrastructure engineered to scale and support over 10,000+ active end-users effectively."
      ]
    }
  ];

  return (
    <section className="experience-section section" id="experience">
      <h2 className="section-title">03. Career Pipeline</h2>

      <div className="experience-container">
        {/* Sidebar select nodes */}
        <div className="exp-selector-track">
          {jobs.map((job) => (
            <button
              key={job.id}
              onClick={() => setSelectedJob(job.id)}
              className={`exp-node-btn ${selectedJob === job.id ? "active" : ""}`}
            >
              <div className="node-marker">
                <div className="node-core"></div>
              </div>
              <div className="node-details">
                <span className="node-company">{job.company}</span>
                <span className="node-role font-mono">{job.role}</span>
              </div>
            </button>
          ))}
          {/* Vertical connecting line */}
          <div className="vertical-line-bg">
            <div 
              className="vertical-line-fill" 
              style={{
                height: `${((jobs.findIndex(j => j.id === selectedJob) + 0.5) / jobs.length) * 100}%`
              }}
            ></div>
          </div>
        </div>

        {/* Selected job pipeline processing representation */}
        <div className="exp-display-pane glass-card">
          {jobs.map((job) => {
            if (job.id !== selectedJob) return null;
            return (
              <div key={job.id} className="exp-content">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role-title">
                      {job.role} <span className="exp-at">@ {job.company}</span>
                    </h3>
                    <p className="exp-meta mono-text">{job.location}</p>
                  </div>
                  <div className="exp-date-box mono-text">
                    <Calendar size={14} />
                    <span>{job.period}</span>
                  </div>
                </div>

                {/* Data Flow Layout: Inputs -> Transformations -> Outputs */}
                <div className="pipeline-flow-layout">
                  {/* Inputs Node */}
                  <div className="pipeline-io-section">
                    <h4 className="pipeline-io-title mono-text">&gt; SOURCE_INPUTS</h4>
                    <div className="tech-chips-grid">
                      {job.inputs.map((input, idx) => (
                        <span key={idx} className="tech-chip">{input}</span>
                      ))}
                    </div>
                  </div>

                  {/* Processing Transformations Node */}
                  <div className="pipeline-io-section">
                    <h4 className="pipeline-io-title mono-text">&gt; TRANSFORM_STEPS</h4>
                    <ul className="transform-list">
                      {job.transformations.map((step, idx) => (
                        <li key={idx} className="transform-item">{step}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Output Node */}
                  <div className="pipeline-io-section">
                    <h4 className="pipeline-io-title mono-text">&gt; METRIC_OUTPUTS</h4>
                    <div className="output-cards-grid">
                      {job.outputs.map((out, idx) => (
                        <div key={idx} className="output-metric-card">
                          <span className="output-bullet"></span>
                          <p className="output-text">{out}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .experience-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          position: relative;
        }

        @media (min-width: 900px) {
          .experience-container {
            flex-direction: row;
            align-items: flex-start;
          }
        }

        .exp-selector-track {
          display: flex;
          flex-direction: row;
          overflow-x: auto;
          gap: 1.5rem;
          padding: 1rem 0.5rem;
          position: relative;
          width: 100%;
        }

        @media (min-width: 900px) {
          .exp-selector-track {
            flex-direction: column;
            width: 280px;
            flex-shrink: 0;
            overflow-x: visible;
            padding: 1.5rem 0;
          }
        }

        .exp-node-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          color: var(--foreground-secondary);
          transition: color 0.2s ease;
          position: relative;
          z-index: 5;
          text-align: left;
          flex-shrink: 0;
        }

        .exp-node-btn:hover {
          color: var(--foreground);
        }

        .node-marker {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 2px solid var(--border);
          background: var(--background);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          flex-shrink: 0;
        }

        .node-core {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: transparent;
          transition: all 0.3s ease;
        }

        .exp-node-btn.active .node-marker {
          border-color: var(--primary);
          box-shadow: 0 0 10px var(--primary);
        }

        .exp-node-btn.active .node-core {
          background: var(--primary);
        }

        .exp-node-btn.active {
          color: var(--primary);
        }

        .node-details {
          display: flex;
          flex-direction: column;
        }

        .node-company {
          font-weight: 700;
          font-size: 1.1rem;
        }

        .node-role {
          font-size: 0.8rem;
          opacity: 0.8;
        }

        /* Connections line inside track */
        .vertical-line-bg {
          display: none;
          position: absolute;
          left: 12px;
          top: 0;
          width: 2px;
          height: 100%;
          background: var(--border);
          z-index: 1;
        }

        .vertical-line-fill {
          width: 100%;
          background: var(--primary);
          box-shadow: 0 0 8px var(--primary);
          transition: height 0.3s ease;
        }

        @media (min-width: 900px) {
          .vertical-line-bg {
            display: block;
          }
        }

        .exp-display-pane {
          flex-grow: 1;
          width: 100%;
          padding: 2rem;
          min-height: 450px;
        }

        .exp-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 1rem;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .exp-role-title {
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .exp-at {
          color: var(--primary);
        }

        .exp-meta {
          font-size: 0.9rem;
          color: var(--foreground-secondary);
          margin-top: 0.25rem;
        }

        .exp-date-box {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border);
          font-size: 0.85rem;
          color: var(--foreground-secondary);
        }

        .pipeline-flow-layout {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .pipeline-io-section {
          border-left: 2px solid var(--border);
          padding-left: 1.5rem;
          position: relative;
        }

        .pipeline-io-section::before {
          content: "";
          position: absolute;
          left: -5px;
          top: 0;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--border);
        }

        .pipeline-io-section:hover {
          border-color: var(--primary);
        }

        .pipeline-io-section:hover::before {
          background: var(--primary);
          box-shadow: 0 0 6px var(--primary);
        }

        .pipeline-io-title {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--foreground-secondary);
          margin-bottom: 1rem;
          letter-spacing: 0.05em;
        }

        .tech-chips-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tech-chip {
          font-size: 0.85rem;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border);
          color: var(--foreground);
        }

        .transform-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .transform-item {
          font-size: 1.05rem;
          color: var(--foreground);
          position: relative;
          padding-left: 1.25rem;
          line-height: 1.6;
        }

        .transform-item::before {
          content: "➔";
          position: absolute;
          left: 0;
          color: var(--primary);
          font-size: 0.85rem;
        }

        .output-cards-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        @media (min-width: 640px) {
          .output-cards-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .output-metric-card {
          padding: 1rem;
          border-radius: 8px;
          background: rgba(16, 185, 129, 0.04);
          border: 1px solid rgba(16, 185, 129, 0.15);
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .output-bullet {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 6px var(--accent);
          margin-top: 0.4rem;
          flex-shrink: 0;
        }

        .output-text {
          font-size: 0.95rem;
          color: var(--foreground);
          line-height: 1.4;
        }
      `}</style>
    </section>
  );
}
