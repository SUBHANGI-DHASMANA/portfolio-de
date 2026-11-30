"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle,
  Database,
  GitHub,
  Layers,
  Maximize2,
  Spark,
  Terminal,
  X,
} from "./Icons";
import type { CaseStudyMedia, Project } from "../data/projects";

function renderFormattedText(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={idx} className="inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

interface ProjectCaseStudyProps {
  project: Project;
}

export default function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  const caseStudy = project.caseStudy;
  const [lightboxMedia, setLightboxMedia] = useState<CaseStudyMedia | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const sectionIds = [
      "overview",
      "control-layer",
      "orchestration",
      "bronze",
      "silver",
      "gold",
      "engineering-issues",
    ];

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setReadProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }

      const scrollPos = window.scrollY + 130;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!lightboxMedia) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxMedia(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxMedia]);

  if (!caseStudy) {
    return null;
  }

  const tocSections = [
    { id: "overview", label: "01. Overview & Dataset" },
    { id: "control-layer", label: "02. Control Layer" },
    { id: "orchestration", label: "03. Orchestration" },
    { id: "bronze", label: "04. Bronze Ingestion" },
    { id: "silver", label: "05. Silver Hybrid" },
    { id: "gold", label: "06. Gold & Direct Lake" },
    { id: "engineering-issues", label: "07. Issues Solved" },
  ];

  return (
    <div className="editorial-shell">
      {/* Reading Progress Indicator */}
      <div className="read-progress-track" aria-hidden="true">
        <div
          className="read-progress-bar"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Left Navigation Sidebar (Desktop) */}
      <aside className="editorial-sidebar" aria-label="Case study navigation">
        <div className="sidebar-brand">
          <Link href="/" className="brand-link">
            <span className="brand-badge mono-text">SD_</span>
            <span className="brand-name">Subhangi Dhasmana</span>
          </Link>
        </div>

        <nav className="sidebar-primary-nav">
          <Link href="/" className="sidebar-nav-item">
            Home
          </Link>
          <Link href="/#projects" className="sidebar-nav-item">
            All Projects
          </Link>
        </nav>

        <div className="sidebar-divider" />

        <div className="sidebar-section-label mono-text">CASE STUDY SECTIONS</div>
        <nav className="sidebar-toc">
          {tocSections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`sidebar-toc-link ${activeSection === sec.id ? "active" : ""}`}
            >
              {sec.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Content Column */}
      <div className="editorial-main">
        {/* Top Utility Bar */}
        <header className="editorial-topbar">
          <div className="topbar-inner">
            <Link href="/#projects" className="topbar-back-btn">
              <ArrowLeft size={15} />
              <span>Back to Projects</span>
            </Link>

            <div className="topbar-badges">
              <span className="topbar-pill-muted">
                <BookOpen size={14} />
                <span>Case Study</span>
              </span>
              <span className="topbar-pill-primary">{caseStudy.platform}</span>
            </div>
          </div>
        </header>

        <ThemeToggle />

        {/* Editorial Article Body */}
        <article className="editorial-article">
          {/* Article Header */}
          <header className="article-hero">
            <div className="hero-meta">
              <span className="meta-domain">{caseStudy.domain}</span>
              <span className="meta-dot">•</span>
              <span className="meta-read">{caseStudy.readTime}</span>
            </div>

            <h1 className="article-title">{project.title}</h1>
            <p className="article-subtitle">{caseStudy.subtitle}</p>

            {/* Mobile Section Jump Pills */}
            <nav className="mobile-toc" aria-label="Jump to section">
              {tocSections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`mobile-toc-link ${activeSection === sec.id ? "active" : ""}`}
                >
                  {sec.label}
                </a>
              ))}
            </nav>

            {/* Environment Specs Strip */}
            <div className="env-grid">
              <div className="env-box">
                <span className="env-label mono-text">WORKSPACE</span>
                <span className="env-val mono-text">{caseStudy.workspace.workspaceName}</span>
              </div>
              <div className="env-box">
                <span className="env-label mono-text">LAKEHOUSE &amp; SCHEMAS</span>
                <span className="env-val mono-text">
                  {caseStudy.workspace.lakehouseName} ({caseStudy.workspace.schemas.join(", ")})
                </span>
              </div>
              <div className="env-box">
                <span className="env-label mono-text">ENTITIES (5)</span>
                <span className="env-val mono-text">{caseStudy.workspace.entities.join(", ")}</span>
              </div>
              <div className="env-box">
                <span className="env-label mono-text">BI SERVING</span>
                <span className="env-val mono-text">Power BI Direct Lake</span>
              </div>
            </div>

            {/* Tech Stack Tags */}
            <div className="article-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* 01. Overview & Dataset */}
          <section id="overview" className="article-section">
            <h2 className="section-heading">
              <span className="heading-num mono-text">01.</span> Architecture Overview &amp; Dataset
            </h2>

            <div className="prose-block">
              {caseStudy.overview.map((paragraph, i) => (
                <p key={i}>{renderFormattedText(paragraph)}</p>
              ))}
            </div>

            {/* End-to-End Lineage Strip */}
            <div className="lineage-box">
              <div className="lineage-label mono-text">&gt; architecture_lineage:</div>
              <div className="lineage-flow">
                {project.pipeline.map((step, idx) => (
                  <React.Fragment key={step}>
                    <div className="lineage-node mono-text">
                      <span className="node-dot" />
                      <span>{step}</span>
                    </div>
                    {idx < project.pipeline.length - 1 && (
                      <span className="lineage-arrow">➔</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="callout-card">
              <div className="callout-header">
                <Database size={18} className="text-primary" />
                <h3 className="callout-title">Contoso Retail Dataset &amp; Day-2 Validation</h3>
              </div>
              <p className="callout-body">
                <strong>Source:</strong> {caseStudy.workspace.datasetSource}.
              </p>
              <p className="callout-body">
                <strong>Covered Entities:</strong>{" "}
                {caseStudy.workspace.entities.map((e, idx) => (
                  <React.Fragment key={e}>
                    <code className="inline-code">{e}</code>
                    {idx < caseStudy.workspace.entities.length - 1 ? ", " : ""}
                  </React.Fragment>
                ))}
                .
              </p>
              <p className="callout-body">
                <strong>Day-2 Simulation:</strong> {caseStudy.workspace.day2Simulation}
              </p>
            </div>
          </section>

          {/* 02. Control Layer */}
          <section id="control-layer" className="article-section">
            <h2 className="section-heading">
              <span className="heading-num mono-text">02.</span> Metadata Control &amp; Audit Layer (<code className="inline-code">meta</code>)
            </h2>
            <p className="section-lead">{renderFormattedText(caseStudy.controlLayer.intro)}</p>

            <div className="stack-list">
              {caseStudy.controlLayer.tables.map((tbl) => (
                <div key={tbl.tableName} className="spec-card">
                  <div className="spec-header">
                    <code className="spec-table-name mono-text">{tbl.tableName}</code>
                    <span className="spec-badge mono-text">DELTA TABLE</span>
                  </div>
                  <p className="spec-purpose">{renderFormattedText(tbl.purpose)}</p>

                  <div className="schema-table-wrap">
                    <table className="schema-table">
                      <thead>
                        <tr>
                          <th className="mono-text">Column</th>
                          <th className="mono-text">Responsibility</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tbl.columns.map((col) => (
                          <tr key={col.name}>
                            <td className="mono-text col-name">{col.name}</td>
                            <td>{renderFormattedText(col.description)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 03. Orchestration */}
          <section id="orchestration" className="article-section">
            <h2 className="section-heading">
              <span className="heading-num mono-text">03.</span> Pipeline Orchestration (<code className="inline-code">{caseStudy.orchestration.pipelineName}</code>)
            </h2>
            <p className="section-lead">{renderFormattedText(caseStudy.orchestration.intro)}</p>

            <figure className="media-figure">
              <div
                className="media-frame"
                onClick={() => setLightboxMedia(caseStudy.orchestration.image)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxMedia(caseStudy.orchestration.image);
                  }
                }}
                aria-label={`Expand ${caseStudy.orchestration.image.title}`}
              >
                <Image
                  src={caseStudy.orchestration.image.src}
                  alt={caseStudy.orchestration.image.alt}
                  width={caseStudy.orchestration.image.width}
                  height={caseStudy.orchestration.image.height}
                  sizes="(max-width: 900px) 100vw, 760px"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
                <span className="zoom-hint">
                  <Maximize2 size={14} />
                  Click to zoom
                </span>
              </div>
              <figcaption className="media-caption">
                <strong className="mono-text">{caseStudy.orchestration.image.title}:</strong>{" "}
                {caseStudy.orchestration.image.caption}
              </figcaption>
            </figure>

            <div className="steps-grid">
              {caseStudy.orchestration.steps.map((s) => (
                <div key={s.step} className="step-card">
                  <div className="step-top">
                    <h3 className="step-title mono-text">{s.step}</h3>
                    <span className="step-type mono-text">{s.activityType}</span>
                  </div>
                  <p className="step-detail">{renderFormattedText(s.detail)}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 04. Bronze Layer */}
          <section id="bronze" className="article-section">
            <h2 className="section-heading">
              <span className="heading-num mono-text">04.</span> Bronze Ingestion (<code className="inline-code">{caseStudy.bronzeLayer.notebookName}</code>)
            </h2>
            <p className="section-lead">{renderFormattedText(caseStudy.bronzeLayer.intro)}</p>

            <div className="two-col-cards">
              <div className="spec-card">
                <div className="card-head">
                  <Terminal size={18} className="text-primary" />
                  <h3>Ingestion Guarantees</h3>
                </div>
                <ul className="bullet-list">
                  {caseStudy.bronzeLayer.highlights.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle size={15} className="bullet-icon" />
                      <span>{renderFormattedText(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="spec-card">
                <div className="card-head">
                  <Layers size={18} className="text-secondary" />
                  <h3>Standardized Audit Columns</h3>
                </div>
                <div className="tech-cols-list">
                  {caseStudy.bronzeLayer.technicalColumns.map((tc) => (
                    <div key={tc.column} className="tech-col-item">
                      <code className="inline-code mono-text">{tc.column}</code>
                      <p>{renderFormattedText(tc.description)}</p>
                    </div>
                  ))}
                </div>
                <div className="cdf-banner mono-text">
                  <span>TBLPROPERTIES:</span>{" "}
                  <code>delta.enableChangeDataFeed = true</code>
                </div>
              </div>
            </div>
          </section>

          {/* 05. Silver Layer */}
          <section id="silver" className="article-section">
            <h2 className="section-heading">
              <span className="heading-num mono-text">05.</span> Silver Layer: Hybrid Declarative + Stateful Architecture
            </h2>
            <p className="section-lead">{renderFormattedText(caseStudy.silverLayer.intro)}</p>

            <figure className="media-figure">
              <div
                className="media-frame"
                onClick={() => setLightboxMedia(caseStudy.silverLayer.lineageImage)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxMedia(caseStudy.silverLayer.lineageImage);
                  }
                }}
                aria-label={`Expand ${caseStudy.silverLayer.lineageImage.title}`}
              >
                <Image
                  src={caseStudy.silverLayer.lineageImage.src}
                  alt={caseStudy.silverLayer.lineageImage.alt}
                  width={caseStudy.silverLayer.lineageImage.width}
                  height={caseStudy.silverLayer.lineageImage.height}
                  sizes="(max-width: 900px) 100vw, 760px"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
                <span className="zoom-hint">
                  <Maximize2 size={14} />
                  Click to zoom
                </span>
              </div>
              <figcaption className="media-caption">
                <strong className="mono-text">{caseStudy.silverLayer.lineageImage.title}:</strong>{" "}
                {caseStudy.silverLayer.lineageImage.caption}
              </figcaption>
            </figure>

            {/* Declarative MLVs */}
            <div className="spec-card" style={{ marginBottom: "1.5rem" }}>
              <div className="spec-header">
                <h3 className="sub-heading">{caseStudy.silverLayer.declarativeMlv.title}</h3>
                <span className="spec-badge mono-text">DECLARATIVE MLVs + CDF</span>
              </div>
              <p className="spec-purpose">
                {renderFormattedText(caseStudy.silverLayer.declarativeMlv.description)}
              </p>

              <div className="view-chips">
                {caseStudy.silverLayer.declarativeMlv.views.map((v) => (
                  <code key={v} className="inline-code mono-text">
                    {v}
                  </code>
                ))}
              </div>

              <div className="schema-table-wrap">
                <table className="schema-table">
                  <thead>
                    <tr>
                      <th className="mono-text">CHECK Constraint</th>
                      <th className="mono-text">Violation Action</th>
                      <th className="mono-text">Engineering Rationale</th>
                    </tr>
                  </thead>
                  <tbody>
                    {caseStudy.silverLayer.declarativeMlv.qualityRules.map((rule) => (
                      <tr key={rule.constraint}>
                        <td className="mono-text col-name">{rule.constraint}</td>
                        <td>
                          <span
                            className={`action-badge mono-text ${
                              rule.action === "ON MISMATCH FAIL"
                                ? "action-fail"
                                : "action-drop"
                            }`}
                          >
                            {rule.action}
                          </span>
                        </td>
                        <td>{rule.rationale}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Stateful SCD2 */}
            <div className="spec-card">
              <div className="spec-header">
                <h3 className="sub-heading">{caseStudy.silverLayer.statefulScd2.title}</h3>
                <code className="spec-badge mono-text">
                  {caseStudy.silverLayer.statefulScd2.notebookName}
                </code>
              </div>

              <div className="scd2-meta-row">
                <div>
                  <span className="meta-mini-label mono-text">TARGET DIMENSIONS:</span>
                  <div className="view-chips">
                    {caseStudy.silverLayer.statefulScd2.targetTables.map((t) => (
                      <code key={t} className="inline-code mono-text">
                        {t}
                      </code>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="meta-mini-label mono-text">HISTORY COLUMNS:</span>
                  <div className="view-chips">
                    {caseStudy.silverLayer.statefulScd2.trackingColumns.map((c) => (
                      <code key={c} className="inline-code mono-text">
                        {c}
                      </code>
                    ))}
                  </div>
                </div>
              </div>

              <ul className="bullet-list">
                {caseStudy.silverLayer.statefulScd2.steps.map((step, i) => (
                  <li key={i}>
                    <Spark size={15} className="bullet-icon" />
                    <span>{renderFormattedText(step)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 06. Gold Layer & Direct Lake */}
          <section id="gold" className="article-section">
            <h2 className="section-heading">
              <span className="heading-num mono-text">06.</span> Gold Analytics &amp; Power BI Direct Lake
            </h2>
            <p className="section-lead">{renderFormattedText(caseStudy.goldLayer.intro)}</p>

            <div className="gold-grid">
              {caseStudy.goldLayer.tables.map((gt) => (
                <div key={gt.name} className="spec-card gold-card">
                  <code className="gold-table-name mono-text">{gt.name}</code>
                  <span className="gold-role mono-text">{gt.role}</span>
                  <p className="gold-desc">{renderFormattedText(gt.grainOrJoin)}</p>
                </div>
              ))}
            </div>

            <div className="callout-card bi-callout">
              <span className="bi-tag mono-text">POWER BI DIRECT LAKE</span>
              <p className="callout-body">{renderFormattedText(caseStudy.goldLayer.biIntegration)}</p>
            </div>
          </section>

          {/* 07. Real Engineering Issues Solved */}
          <section id="engineering-issues" className="article-section">
            <h2 className="section-heading">
              <span className="heading-num mono-text">07.</span> Real Engineering Issues I Solved
            </h2>
            <p className="section-lead">
              Building inside a real Microsoft Fabric workspace surfaced platform-specific constraints and data modeling edge cases that required pragmatic architectural fixes:
            </p>

            <div className="stack-list">
              {caseStudy.engineeringIssues.map((issue) => (
                <div key={issue.id} className="spec-card issue-card">
                  <div className="issue-header">
                    <span className="issue-num mono-text">ISSUE #{issue.id}</span>
                    <AlertTriangle size={18} className="issue-icon" />
                  </div>
                  <h3 className="issue-title">{issue.title}</h3>

                  <div className="issue-details-grid">
                    <div className="issue-detail-box">
                      <span className="detail-label mono-text">SYMPTOM</span>
                      <p>{renderFormattedText(issue.symptom)}</p>
                    </div>
                    <div className="issue-detail-box">
                      <span className="detail-label mono-text">ROOT CAUSE</span>
                      <p>{renderFormattedText(issue.rootCause)}</p>
                    </div>
                    <div className="issue-detail-box resolution-box">
                      <span className="detail-label mono-text">RESOLUTION</span>
                      <p>{renderFormattedText(issue.resolution)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom CTA */}
          <footer className="article-footer">
            <div>
              <span className="mono-text footer-kicker">&gt; end_of_case_study</span>
              <h3 className="footer-heading">Want to discuss this Fabric architecture?</h3>
            </div>
            <div className="footer-actions">
              <Link href="/#projects" className="btn btn-secondary">
                <ArrowLeft size={16} />
                <span>All Projects</span>
              </Link>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <GitHub size={16} />
                  <span>View Code</span>
                </a>
              )}
              <Link href="/#contact" className="btn btn-primary">
                <span>Get in Touch</span>
              </Link>
            </div>
          </footer>
        </article>
      </div>

      {/* Fullscreen Image Lightbox */}
      {lightboxMedia && (
        <div
          className="lightbox-overlay"
          onClick={() => setLightboxMedia(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxMedia.title}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-bar">
              <span className="mono-text lightbox-title">{lightboxMedia.title}</span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightboxMedia(null)}
                aria-label="Close image preview"
              >
                <X size={20} />
              </button>
            </div>
            <Image
              src={lightboxMedia.src}
              alt={lightboxMedia.alt}
              width={lightboxMedia.width}
              height={lightboxMedia.height}
              sizes="95vw"
              style={{ width: "100%", height: "auto", borderRadius: "8px", background: "#ffffff" }}
            />
            <p className="lightbox-caption">{lightboxMedia.caption}</p>
          </div>
        </div>
      )}

      <style jsx>{`
        .editorial-shell {
          min-height: 100vh;
          display: flex;
          background: var(--background);
          color: var(--foreground);
          position: relative;
        }

        .read-progress-track {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: transparent;
          z-index: 150;
          pointer-events: none;
        }

        .read-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          transition: width 0.1s linear;
        }

        /* Left Sidebar */
        .editorial-sidebar {
          display: none;
        }

        @media (min-width: 1024px) {
          .editorial-sidebar {
            display: flex;
            flex-direction: column;
            width: 260px;
            flex-shrink: 0;
            position: sticky;
            top: 0;
            height: 100vh;
            overflow-y: auto;
            background: var(--card-bg);
            border-right: 1px solid var(--border);
            padding: 1.35rem 1.1rem 2rem;
            z-index: 30;
          }
        }

        .sidebar-brand {
          padding: 0 0.5rem 1.25rem;
          border-bottom: 1px solid var(--border);
          margin-bottom: 1rem;
        }

        .brand-link {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .brand-badge {
          font-size: 0.9rem;
          font-weight: 700;
          padding: 0.3rem 0.55rem;
          border-radius: 6px;
          background: var(--primary);
          color: var(--btn-primary-text);
        }

        .brand-name {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--foreground);
        }

        .sidebar-primary-nav {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .sidebar-nav-item {
          display: flex;
          align-items: center;
          padding: 0.5rem 0.75rem;
          border-radius: 8px;
          font-size: 0.92rem;
          font-weight: 500;
          color: var(--foreground-secondary);
          transition: all 0.2s ease;
        }

        .sidebar-nav-item:hover {
          background: var(--surface-subtle);
          color: var(--foreground);
        }

        .sidebar-divider {
          height: 1px;
          background: var(--border);
          margin: 1rem 0;
        }

        .sidebar-section-label {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--foreground-secondary);
          padding: 0 0.75rem 0.6rem;
        }

        .sidebar-toc {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .sidebar-toc-link {
          display: block;
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--foreground-secondary);
          padding: 0.48rem 0.75rem;
          border-radius: 8px;
          transition: all 0.2s ease;
          line-height: 1.4;
        }

        .sidebar-toc-link:hover {
          background: var(--surface-subtle);
          color: var(--foreground);
        }

        .sidebar-toc-link.active {
          background: rgba(var(--primary-rgb), 0.12);
          color: var(--primary);
          font-weight: 600;
        }

        /* Main Area */
        .editorial-main {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .editorial-topbar {
          position: sticky;
          top: 0;
          z-index: 40;
          height: 70px;
          background: var(--card-bg);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
        }

        .topbar-inner {
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
          padding: 0 5.25rem 0 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .topbar-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--foreground);
          background: var(--surface-subtle);
          border: 1px solid var(--tag-border);
          padding: 0.45rem 0.9rem;
          border-radius: 8px;
          transition: all 0.2s ease;
        }

        .topbar-back-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .topbar-badges {
          display: none;
          align-items: center;
          gap: 0.5rem;
        }

        @media (min-width: 640px) {
          .topbar-badges {
            display: flex;
          }
        }

        .topbar-pill-muted {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--foreground);
          background: var(--surface-subtle);
          border: 1px solid var(--tag-border);
          padding: 0.38rem 0.78rem;
          border-radius: 8px;
        }

        .topbar-pill-primary {
          display: inline-flex;
          align-items: center;
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--btn-primary-text);
          background: var(--primary);
          padding: 0.38rem 0.82rem;
          border-radius: 8px;
        }

        /* Editorial Article */
        .editorial-article {
          width: 100%;
          max-width: 820px;
          margin: 0 auto;
          padding: 2.5rem 1.5rem 5rem;
        }

        .article-hero {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          padding-bottom: 2.25rem;
          margin-bottom: 2.5rem;
          border-bottom: 1px solid var(--border);
        }

        .hero-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.88rem;
          font-weight: 600;
        }

        .meta-domain {
          color: var(--primary);
        }

        .meta-dot {
          color: var(--foreground-secondary);
        }

        .meta-read {
          color: var(--foreground-secondary);
          font-weight: 500;
        }

        .article-title {
          font-size: clamp(2rem, 4vw, 2.8rem);
          line-height: 1.18;
          color: var(--foreground);
          letter-spacing: -0.025em;
        }

        .article-subtitle {
          font-size: 1.125rem;
          line-height: 1.75;
          color: var(--foreground-secondary);
        }

        .mobile-toc {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        @media (min-width: 1024px) {
          .mobile-toc {
            display: none;
          }
        }

        .mobile-toc-link {
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--tag-text);
          background: var(--tag-bg);
          border: 1px solid var(--tag-border);
          padding: 0.35rem 0.7rem;
          border-radius: 9999px;
        }

        .mobile-toc-link.active {
          color: var(--btn-primary-text);
          background: var(--primary);
          border-color: var(--primary);
        }

        .env-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.85rem;
        }

        @media (min-width: 640px) {
          .env-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .env-box {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 0.9rem 1.1rem;
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .env-label {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--primary);
        }

        .env-val {
          font-size: 0.88rem;
          color: var(--foreground);
          line-height: 1.45;
          word-break: break-word;
        }

        .article-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tag-chip {
          font-size: 0.82rem;
          font-weight: 500;
          padding: 0.32rem 0.8rem;
          border-radius: 9999px;
          background: var(--tag-bg);
          border: 1px solid var(--tag-border);
          color: var(--tag-text);
        }

        /* Sections */
        .article-section {
          margin-bottom: 3.75rem;
          scroll-margin-top: 90px;
        }

        .section-heading {
          font-size: 1.55rem;
          line-height: 1.3;
          color: var(--foreground);
          margin-bottom: 1.15rem;
        }

        .heading-num {
          color: var(--primary);
          margin-right: 0.35rem;
        }

        .section-lead {
          font-size: 1.0625rem;
          line-height: 1.8;
          color: var(--foreground-secondary);
          margin-bottom: 1.5rem;
        }

        .prose-block p {
          font-size: 1.0625rem;
          line-height: 1.82;
          color: var(--foreground-secondary);
          margin-bottom: 1.2rem;
        }

        :global(.inline-code) {
          font-family: var(--font-mono);
          font-size: 0.86em;
          padding: 0.12rem 0.42rem;
          border-radius: 5px;
          background: var(--code-bg);
          border: 1px solid var(--code-border);
          color: var(--code-text);
          font-weight: 500;
        }

        .lineage-box {
          background: var(--surface-subtle);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 1.1rem 1.25rem;
          margin: 1.5rem 0;
        }

        .lineage-label {
          font-size: 0.75rem;
          color: var(--foreground-secondary);
          margin-bottom: 0.75rem;
        }

        .lineage-flow {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.55rem;
        }

        .lineage-node {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.38rem 0.75rem;
          border-radius: 6px;
          font-size: 0.8rem;
          background: var(--card-bg);
          border: 1px solid var(--border);
          color: var(--foreground);
        }

        .node-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--primary);
        }

        .lineage-arrow {
          color: var(--foreground-secondary);
          font-size: 0.8rem;
        }

        .callout-card,
        .spec-card,
        .step-card,
        .media-figure {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.35rem;
        }

        .callout-card {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .callout-header,
        .card-head {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 0.25rem;
        }

        .callout-title,
        .card-head h3 {
          font-size: 1.08rem;
          color: var(--foreground);
        }

        .callout-body {
          font-size: 0.98rem;
          color: var(--foreground-secondary);
          line-height: 1.7;
        }

        .text-primary {
          color: var(--primary);
        }

        .text-secondary {
          color: var(--secondary);
        }

        .stack-list {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
        }

        .spec-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .spec-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .spec-table-name {
          font-size: 1.04rem;
          font-weight: 700;
          color: var(--primary);
        }

        .spec-badge {
          font-size: 0.74rem;
          font-weight: 600;
          padding: 0.24rem 0.62rem;
          border-radius: 9999px;
          background: rgba(var(--secondary-rgb), 0.1);
          border: 1px solid rgba(var(--secondary-rgb), 0.28);
          color: var(--secondary);
        }

        .spec-purpose {
          font-size: 0.98rem;
          color: var(--foreground-secondary);
          line-height: 1.7;
        }

        .schema-table-wrap {
          width: 100%;
          overflow-x: auto;
          border: 1px solid var(--border);
          border-radius: 8px;
        }

        .schema-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.92rem;
        }

        .schema-table th,
        .schema-table td {
          text-align: left;
          padding: 0.8rem 1rem;
          border-bottom: 1px solid var(--border);
        }

        .schema-table th {
          font-size: 0.75rem;
          letter-spacing: 0.05em;
          color: var(--foreground);
          background: var(--surface-subtle);
        }

        .schema-table tr:last-child td {
          border-bottom: none;
        }

        .schema-table td {
          color: var(--foreground-secondary);
          line-height: 1.6;
        }

        .col-name {
          color: var(--foreground);
          font-weight: 600;
          white-space: nowrap;
        }

        .media-figure {
          padding: 1rem;
          margin-bottom: 1.5rem;
        }

        .media-frame {
          position: relative;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid var(--border);
          background: #ffffff;
          cursor: zoom-in;
        }

        .zoom-hint {
          position: absolute;
          bottom: 0.75rem;
          right: 0.75rem;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.78rem;
          font-weight: 600;
          padding: 0.38rem 0.75rem;
          border-radius: 8px;
          background: rgba(15, 23, 42, 0.88);
          color: #ffffff;
          backdrop-filter: blur(6px);
        }

        .media-caption {
          margin-top: 0.85rem;
          font-size: 0.92rem;
          line-height: 1.65;
          color: var(--foreground-secondary);
        }

        .steps-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.9rem;
        }

        .step-top {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .step-title {
          font-size: 0.98rem;
          color: var(--foreground);
        }

        .step-type {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--primary);
          padding: 0.22rem 0.6rem;
          border-radius: 9999px;
          background: rgba(var(--primary-rgb), 0.1);
          border: 1px solid rgba(var(--primary-rgb), 0.24);
        }

        .step-detail {
          font-size: 0.97rem;
          color: var(--foreground-secondary);
          line-height: 1.68;
        }

        .two-col-cards {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }

        @media (min-width: 768px) {
          .two-col-cards {
            grid-template-columns: 1fr 1fr;
          }
        }

        .bullet-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .bullet-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.96rem;
          color: var(--foreground-secondary);
          line-height: 1.65;
        }

        .bullet-icon {
          color: var(--primary);
          flex-shrink: 0;
          margin-top: 0.28rem;
        }

        .tech-cols-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .tech-col-item p {
          font-size: 0.93rem;
          color: var(--foreground-secondary);
          margin-top: 0.28rem;
          line-height: 1.6;
        }

        .cdf-banner {
          margin-top: 0.5rem;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          font-size: 0.85rem;
          background: rgba(5, 150, 105, 0.08);
          border: 1px solid rgba(5, 150, 105, 0.25);
          color: var(--accent);
        }

        .sub-heading {
          font-size: 1.15rem;
          color: var(--foreground);
        }

        .view-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .action-badge {
          font-size: 0.73rem;
          padding: 0.22rem 0.6rem;
          border-radius: 9999px;
          font-weight: 600;
          white-space: nowrap;
        }

        .action-drop {
          background: rgba(245, 158, 11, 0.14);
          color: #b45309;
          border: 1px solid rgba(245, 158, 11, 0.35);
        }

        :global([data-theme="dark"]) .action-drop {
          color: #fbbf24;
        }

        .action-fail {
          background: rgba(239, 68, 68, 0.14);
          color: #b91c1c;
          border: 1px solid rgba(239, 68, 68, 0.35);
        }

        :global([data-theme="dark"]) .action-fail {
          color: #f87171;
        }

        .scd2-meta-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        @media (min-width: 768px) {
          .scd2-meta-row {
            grid-template-columns: 1fr 1fr;
          }
        }

        .meta-mini-label {
          display: block;
          font-size: 0.73rem;
          font-weight: 700;
          color: var(--foreground-secondary);
          margin-bottom: 0.45rem;
          letter-spacing: 0.05em;
        }

        .gold-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.15rem;
          margin-bottom: 1.25rem;
        }

        @media (min-width: 768px) {
          .gold-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .gold-card {
          gap: 0.5rem;
        }

        .gold-table-name {
          font-size: 0.96rem;
          font-weight: 700;
          color: var(--primary);
        }

        .gold-role {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--secondary);
        }

        .gold-desc {
          font-size: 0.93rem;
          color: var(--foreground-secondary);
          line-height: 1.62;
        }

        .bi-callout {
          border-color: rgba(var(--primary-rgb), 0.3);
        }

        .bi-tag {
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--primary);
          letter-spacing: 0.05em;
        }

        .issue-card {
          border-color: rgba(var(--secondary-rgb), 0.25);
        }

        .issue-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .issue-num {
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--secondary);
          padding: 0.22rem 0.65rem;
          border-radius: 9999px;
          background: rgba(var(--secondary-rgb), 0.1);
          border: 1px solid rgba(var(--secondary-rgb), 0.28);
        }

        .issue-icon {
          color: #d97706;
        }

        .issue-title {
          font-size: 1.15rem;
          color: var(--foreground);
          line-height: 1.45;
        }

        .issue-details-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.8rem;
        }

        .issue-detail-box {
          padding: 0.9rem 1.05rem;
          border-radius: 8px;
          background: var(--surface-subtle);
          border: 1px solid var(--border);
          border-left: 3px solid var(--border);
        }

        .resolution-box {
          border-color: rgba(5, 150, 105, 0.28);
          border-left-color: var(--accent);
          background: rgba(5, 150, 105, 0.06);
        }

        .detail-label {
          display: block;
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--foreground);
          margin-bottom: 0.35rem;
          letter-spacing: 0.06em;
        }

        .resolution-box .detail-label {
          color: var(--accent);
        }

        .issue-detail-box p {
          font-size: 0.95rem;
          color: var(--foreground-secondary);
          line-height: 1.66;
        }

        .article-footer {
          margin-top: 3rem;
          padding: 1.5rem;
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          justify-content: space-between;
          align-items: flex-start;
        }

        @media (min-width: 768px) {
          .article-footer {
            flex-direction: row;
            align-items: center;
          }
        }

        .footer-kicker {
          font-size: 0.8rem;
          color: var(--primary);
        }

        .footer-heading {
          font-size: 1.22rem;
          margin-top: 0.25rem;
          color: var(--foreground);
        }

        .footer-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .lightbox-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: rgba(10, 15, 28, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .lightbox-content {
          max-width: 1200px;
          width: 100%;
          max-height: 92vh;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.25rem;
          overflow: auto;
        }

        .lightbox-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
        }

        .lightbox-title {
          font-size: 0.95rem;
          color: var(--primary);
        }

        .lightbox-close {
          background: var(--surface-subtle);
          border: 1px solid var(--tag-border);
          color: var(--foreground);
          border-radius: 6px;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .lightbox-close:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .lightbox-caption {
          font-size: 0.92rem;
          color: var(--foreground-secondary);
          line-height: 1.6;
        }
      `}</style>
    </div>
  );
}
