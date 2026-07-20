import React from "react";
import { Award, ExternalLink } from "./Icons";

type Certification = {
  title: string;
  issuer: string;
  link: string;
  skillsCovered: string[];
};

type LearningTrack = {
  title: string;
  details: string;
  status: string;
};

export default function Certifications() {
  const certifications: Certification[] = [
    {
      title: "Google Cloud Fundamentals: Core Infrastructure",
      issuer: "Google Cloud",
      link: "https://www.coursera.org/account/accomplishments/records/google-cloud-fundamentals",
      skillsCovered: ["Compute Engine (GCE)", "Cloud Storage (GCS)", "BigQuery Warehouse", "GCP VPC Networking", "IAM Security"]
    },
    {
      title: "Data Engineering for Beginners: Learn SQL, Python & Spark",
      issuer: "Data Engineering Academy",
      link: "https://www.udemy.com/certificate/data-engineering-for-beginners-sql-python-spark",
      skillsCovered: ["Structured Query Language (SQL)", "Python Scripting", "Apache Spark Core", "PySpark DataFrames", "Data Transformation"]
    }
  ];

  const learnings: LearningTrack[] = [
    {
      title: "Agentic Design Patterns (LangGraph)",
      details: "Building stateful multi-agent systems, cycles, routers, and fallback loops to automate logical pathways.",
      status: "Actively Implementing"
    },
    {
      title: "Vector Search & Retrieval Mechanics",
      details: "Configuring FAISS similarity indices, dense/sparse embeddings, and vectorless/hybrid search models.",
      status: "Research & Design"
    },
    {
      title: "GPU In-Memory Acceleration",
      details: "Leveraging RAPIDS (cuDF/cuML) for running high-speed data frame operations directly on Nvidia GPUs.",
      status: "Advanced Testing"
    }
  ];

  return (
    <section className="cert-section section" id="certifications">
      <h2 className="section-title">05. Credentials & Learning Labs</h2>

      <div className="grid-2">
        {/* Left Side: Certifications */}
        <div className="cert-column">
          <h3 className="sub-section-title mono-text">&gt; verified_credentials:</h3>
          <div className="cert-list">
            {certifications.map((cert, index) => (
              <div key={index} className="glass-card cert-card">
                <div className="cert-header">
                  <div className="cert-icon-title">
                    <Award className="cert-badge-icon" size={24} />
                    <div>
                      <h4 className="cert-title">{cert.title}</h4>
                      <p className="cert-issuer mono-text">{cert.issuer}</p>
                    </div>
                  </div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-verify-link"
                    aria-label="Verify Certificate"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
                <div className="cert-skills">
                  {cert.skillsCovered.map((skill, idx) => (
                    <span key={idx} className="cert-skill-chip">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Continuous Learning Labs */}
        <div className="cert-column">
          <h3 className="sub-section-title mono-text">&gt; research_labs:</h3>
          <div className="labs-list">
            {learnings.map((lab, index) => (
              <div key={index} className="glass-card lab-card">
                <div className="lab-header">
                  <h4 className="lab-title">{lab.title}</h4>
                  <span className="lab-status-badge mono-text">{lab.status}</span>
                </div>
                <p className="lab-details">{lab.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .cert-section {
          position: relative;
        }

        .sub-section-title {
          font-size: 0.9rem;
          color: var(--primary);
          margin-bottom: 1.5rem;
          letter-spacing: 0.05em;
        }

        .cert-column {
          display: flex;
          flex-direction: column;
        }

        .cert-list, .labs-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .cert-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .cert-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }

        .cert-icon-title {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .cert-badge-icon {
          color: var(--primary);
          flex-shrink: 0;
          margin-top: 0.2rem;
        }

        .cert-title {
          font-size: 1.15rem;
          font-weight: 700;
          line-height: 1.3;
          color: var(--foreground);
        }

        .cert-issuer {
          font-size: 0.8rem;
          color: var(--foreground-secondary);
          margin-top: 0.15rem;
        }

        .cert-verify-link {
          color: var(--foreground-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.4rem;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border);
          transition: all 0.2s ease;
        }

        .cert-verify-link:hover {
          color: var(--primary);
          border-color: var(--border-hover);
          transform: scale(1.05);
        }

        .cert-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .cert-skill-chip {
          font-size: 0.75rem;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          background: rgba(0, 242, 254, 0.03);
          border: 1px solid rgba(0, 242, 254, 0.08);
          color: var(--foreground-secondary);
        }

        .lab-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          border-left: 3px solid var(--secondary);
        }

        .lab-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .lab-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--foreground);
        }

        .lab-status-badge {
          font-size: 0.7rem;
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
          background: rgba(168, 85, 247, 0.05);
          border: 1px solid rgba(168, 85, 247, 0.15);
          color: var(--secondary);
        }

        .lab-details {
          font-size: 0.95rem;
          color: var(--foreground-secondary);
          line-height: 1.5;
        }
      `}</style>
    </section>
  );
}
