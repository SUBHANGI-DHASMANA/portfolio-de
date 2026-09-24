"use client";

import React, { useState, useEffect } from "react";
import { GitHub, LinkedIn, Mail } from "./Icons";
import PipelineAnimation from "./PipelineAnimation";

const words = [
  "Data Engineer",
  "Databricks & Lakehouse Architect",
  "Autonomous Agent Systems",
  "GCP Cloud Engineer"
];

export default function Intro() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % words.length;
      const fullWord = words[i];

      if (isDeleting) {
        setText(fullWord.substring(0, text.length - 1));
        setTypingSpeed(40);
      } else {
        setText(fullWord.substring(0, text.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && text === fullWord) {
        setTypingSpeed(2500); // pause on complete word
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(400); // pause before typing next word
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section className="intro-section section" id="home">
      <div className="intro-container">
        <div className="mono-text intro-tag">{"system.init() -> status: online"}</div>
        <h1 className="intro-name">SUBHANGI DHASMANA</h1>
        <h2 className="intro-role">
          <span>{text}</span>
          <span className="cursor"></span>
        </h2>
        <p className="intro-bio">
          I build scalable data platforms, LLM-based applications, and autonomous agent frameworks across GCP and Databricks. 
          Specialized in Medallion Architecture (Bronze-Silver-Gold), Text-to-SQL systems, and end-to-end data pipeline automation.
        </p>

        <div className="intro-socials">
          <a
            href="https://github.com/SUBHANGI-DHASMANA"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <GitHub size={22} />
          </a>
          <a
            href="https://linkedin.com/in/subhangidhasmana"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LinkedIn"
          >
            <LinkedIn size={22} />
          </a>
          <a
            href="mailto:subhangi.dhasmana@gmail.com"
            className="social-link"
            aria-label="Email"
          >
            <Mail size={22} />
          </a>
        </div>

        <div className="intro-ctas">
          <a href="#experience" className="btn btn-primary">
            View Pipelines
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get In Touch
          </a>
        </div>

        <div className="hero-pipeline-box">
          <div className="pipeline-header">
            <span className="pipeline-dot red"></span>
            <span className="pipeline-dot yellow"></span>
            <span className="pipeline-dot green"></span>
            <span className="pipeline-title mono-text">live_stream_monitor.sh</span>
          </div>
          <PipelineAnimation />
        </div>
      </div>

      <style jsx>{`
        .intro-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-top: 8rem;
          padding-bottom: 4rem;
        }

        .intro-container {
          width: 100%;
          text-align: center;
        }

        .intro-tag {
          font-size: 0.9rem;
          color: var(--primary);
          letter-spacing: 0.1em;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
        }

        .intro-name {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 1rem;
          letter-spacing: -0.03em;
          background: linear-gradient(135deg, var(--foreground) 30%, var(--foreground-secondary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .intro-role {
          font-size: 1.75rem;
          font-family: var(--font-mono);
          color: var(--secondary);
          margin-bottom: 2rem;
          min-height: 2.5rem;
          font-weight: 500;
        }

        .intro-bio {
          max-width: 600px;
          margin: 0 auto 2.5rem auto;
          font-size: 1.15rem;
          color: var(--foreground-secondary);
          line-height: 1.7;
        }

        .intro-socials {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .social-link {
          color: var(--foreground-secondary);
          transition: color 0.2s ease, transform 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
          border-radius: 50%;
          background: var(--border);
          border: 1px solid transparent;
        }

        .social-link:hover {
          color: var(--primary);
          transform: translateY(-3px);
          background: rgba(var(--primary-rgb), 0.1);
          border-color: var(--border-hover);
        }

        .intro-ctas {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 5rem;
        }

        .hero-pipeline-box {
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--card-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          overflow: hidden;
          margin-top: 2rem;
          box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.5);
        }

        .pipeline-header {
          background: rgba(0, 0, 0, 0.2);
          border-bottom: 1px solid var(--border);
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .pipeline-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .pipeline-dot.red { background-color: #ef4444; }
        .pipeline-dot.yellow { background-color: #f59e0b; }
        .pipeline-dot.green { background-color: #10b981; }

        .pipeline-title {
          font-size: 0.8rem;
          color: var(--foreground-secondary);
          margin-left: 0.5rem;
        }

        @media (min-width: 768px) {
          .intro-name {
            font-size: 5rem;
          }
          .intro-role {
            font-size: 2.25rem;
          }
        }
      `}</style>
    </section>
  );
}
