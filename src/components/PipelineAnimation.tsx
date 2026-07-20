import React from "react";

export default function PipelineAnimation() {
  return (
    <div className="pipeline-container">
      <svg
        className="pipeline-svg"
        viewBox="0 0 950 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Glowing Filters */}
        <defs>
          <filter id="glow-primary" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-secondary" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Data flow path 1: Sources -> Spark (Ingestion) */}
        <path
          d="M 80 60 L 280 100"
          stroke="var(--pipeline-line)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 80 140 L 280 100"
          stroke="var(--pipeline-line)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        {/* Flow streams */}
        <path
          d="M 80 60 L 280 100"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeLinecap="round"
          className="pipeline-flow"
          filter="url(#glow-primary)"
        />
        <path
          d="M 80 140 L 280 100"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeLinecap="round"
          className="pipeline-flow-fast"
          filter="url(#glow-primary)"
          style={{ animationDelay: "-1s" }}
        />

        {/* Node 1: Ingestion Sources */}
        <circle cx="80" cy="60" r="6" fill="var(--background)" stroke="var(--primary)" strokeWidth="3" />
        <circle cx="80" cy="140" r="6" fill="var(--background)" stroke="var(--primary)" strokeWidth="3" />
        <text x="80" y="40" textAnchor="middle" fill="var(--foreground-secondary)" className="pipeline-label">API Ingest</text>
        <text x="80" y="165" textAnchor="middle" fill="var(--foreground-secondary)" className="pipeline-label">Pub/Sub Queue</text>

        {/* Data flow path 2: Spark -> BigQuery (ETL / Transform) */}
        <path
          d="M 280 100 H 480"
          stroke="var(--pipeline-line)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 280 100 H 480"
          stroke="var(--secondary)"
          strokeWidth="2"
          strokeLinecap="round"
          className="pipeline-flow"
          filter="url(#glow-secondary)"
          style={{ animationDelay: "-0.5s" }}
        />

        {/* Node 2: Spark & Databricks */}
        <g className="pulse-node">
          <circle cx="280" cy="100" r="14" fill="var(--background)" stroke="var(--primary)" strokeWidth="3" />
          <circle cx="280" cy="100" r="24" stroke="var(--primary)" strokeWidth="1.5" strokeOpacity="0.3" className="node-ripple-280" />
          {/* Stacked DB/Processing levels instead of "X" */}
          <path d="M 274 96 L 280 93 L 286 96 L 280 99 Z" stroke="var(--primary)" strokeWidth="1.2" fill="none" />
          <path d="M 274 100 L 280 103 L 286 100" stroke="var(--primary)" strokeWidth="1.2" />
          <path d="M 274 104 L 280 107 L 286 104" stroke="var(--primary)" strokeWidth="1.2" />
        </g>
        <text x="280" y="70" textAnchor="middle" fill="var(--foreground)" className="pipeline-label-bold">Spark / Databricks</text>

        {/* Data flow path 3: BigQuery -> AI (Insights) */}
        <path
          d="M 480 100 H 680"
          stroke="var(--pipeline-line)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 480 100 H 680"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeLinecap="round"
          className="pipeline-flow-fast"
          filter="url(#glow-primary)"
          style={{ animationDelay: "-1.5s" }}
        />

        {/* Node 3: BigQuery Lakehouse */}
        <g className="pulse-node">
          <circle cx="480" cy="100" r="14" fill="var(--background)" stroke="var(--secondary)" strokeWidth="3" />
          <circle cx="480" cy="100" r="24" stroke="var(--secondary)" strokeWidth="1.5" strokeOpacity="0.3" className="node-ripple-480" />
          {/* Cylinder icon */}
          <ellipse cx="480" cy="94" rx="6" ry="2.5" stroke="var(--secondary)" strokeWidth="1.5" />
          <path d="M 474 94 V 105 A 6 2.5 0 0 0 486 105 V 94" stroke="var(--secondary)" strokeWidth="1.5" />
        </g>
        <text x="480" y="70" textAnchor="middle" fill="var(--foreground)" className="pipeline-label-bold">BigQuery Lakehouse</text>

        {/* Data flow path 4: AI Outputs */}
        <path
          d="M 680 100 L 840 60"
          stroke="var(--pipeline-line)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 680 100 L 840 140"
          stroke="var(--pipeline-line)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 680 100 L 840 60"
          stroke="var(--secondary)"
          strokeWidth="2"
          strokeLinecap="round"
          className="pipeline-flow"
          filter="url(#glow-secondary)"
        />
        <path
          d="M 680 100 L 840 140"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeLinecap="round"
          className="pipeline-flow-fast"
          filter="url(#glow-primary)"
        />

        {/* Node 4: Agentic AI / LLMs */}
        <g className="pulse-node">
          <circle cx="680" cy="100" r="14" fill="var(--background)" stroke="var(--primary)" strokeWidth="3" />
          <circle cx="680" cy="100" r="24" stroke="var(--primary)" strokeWidth="1.5" strokeOpacity="0.3" className="node-ripple-680" />
          {/* Gemini Sparkle Logo instead of sad face */}
          <path
            d="M 680 91 Q 680 100 671 100 Q 680 100 680 109 Q 680 100 689 100 Q 680 100 680 91 Z"
            fill="var(--primary)"
          />
        </g>
        <text x="680" y="70" textAnchor="middle" fill="var(--foreground)" className="pipeline-label-bold">Gemini & LangGraph</text>

        {/* Terminal nodes */}
        <circle cx="840" cy="60" r="6" fill="var(--background)" stroke="var(--secondary)" strokeWidth="3" />
        <circle cx="840" cy="140" r="6" fill="var(--background)" stroke="var(--primary)" strokeWidth="3" />
        <text x="855" y="64" textAnchor="start" fill="var(--foreground-secondary)" className="pipeline-label">AI Agent</text>
        <text x="855" y="144" textAnchor="start" fill="var(--foreground-secondary)" className="pipeline-label">Alerts</text>
      </svg>

      <style jsx>{`
        .pipeline-container {
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
          overflow: hidden;
          padding: 1rem 0;
          opacity: 0.95;
          user-select: none;
        }

        .pipeline-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        .pipeline-label {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.05em;
        }

        .pipeline-label-bold {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        @keyframes ripple {
          0% {
            transform: scale(0.6);
            opacity: 1;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }

        .node-ripple-280 {
          transform-origin: 280px 100px;
          animation: ripple 2.5s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
        
        .node-ripple-480 {
          transform-origin: 480px 100px;
          animation: ripple 2.5s cubic-bezier(0.16, 1, 0.3, 1) infinite;
          animation-delay: 1.25s;
        }

        .node-ripple-680 {
          transform-origin: 680px 100px;
          animation: ripple 2.5s cubic-bezier(0.16, 1, 0.3, 1) infinite;
          animation-delay: 0.6s;
        }
      `}</style>
    </div>
  );
}
