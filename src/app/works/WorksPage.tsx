"use client";

import React from "react";
import Link from "next/link";
import { useWorksPage } from "@/hooks";
import { SlotNumber } from "@/components/SlotNumber";
import "./WorksPage.scss";

export function WorksPage() {
  const {
    isLoading,
    selectedCategory,
    setSelectedCategory,
    searchTerm,
    setSearchTerm,
    viewMode,
    setViewMode,
    categories,
    filteredProjects,
    totalCount,
    breakdownMetrics,
    handleCardClick,
    isFilterOpen,
    setIsFilterOpen,
    filterDropdownRef,
  } = useWorksPage();

  return (
    <div className="works-container">
      {/* Main Title */}
      <section className="title-section">
        <div className="title-meta">
          <span>● GITHUB REPOSITORY ARCHIVE</span>
        </div>
        <div className="title-wrap">
          <h1 className="main-title">
            INDEX OF WORKS <span className="count-badge">({totalCount})</span>
          </h1>
          <div className="view-toggle">
            <button
              className={`toggle-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
            >
              :: GRID
            </button>
            <button
              className={`toggle-btn ${viewMode === "table" ? "active" : ""}`}
              onClick={() => setViewMode("table")}
            >
              = TABLE
            </button>
          </div>
        </div>
      </section>

      {/* Search & Filter Control Bar */}
      <section className="control-bar">
        <div className="search-input-box">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by title, stack, or description..."
          />
        </div>

        <div className="category-dropdown" ref={filterDropdownRef}>
          <button
            type="button"
            className={`dropdown-trigger ${isFilterOpen ? "is-open" : ""}`}
            onClick={() => setIsFilterOpen((prev) => !prev)}
            aria-expanded={isFilterOpen}
            aria-haspopup="listbox"
          >
            <span className="trigger-prefix">CATEGORY //</span>
            <span className="trigger-value">{selectedCategory}</span>
            <span className="trigger-arrow">{isFilterOpen ? "▴" : "▾"}</span>
          </button>

          {isFilterOpen && (
            <ul className="dropdown-menu" role="listbox">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <li key={cat} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={`dropdown-option ${isSelected ? "is-selected" : ""}`}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setIsFilterOpen(false);
                      }}
                    >
                      <span>{cat}</span>
                      {isSelected && <span className="check-mark">●</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {/* Display List */}
      {isLoading ? (
        <div className="works-loading-skeleton">
          <p>LOADING ARCHIVED PROJECTS FROM DATABASE...</p>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="works-empty">
          <p>게시된 프로젝트가 없습니다.</p>
        </div>
      ) : viewMode === "grid" ? (
        /* Works Display (Grid Mode) */
        <section className="works-grid">
          {filteredProjects.map((work) => {
            const repo = work.repository;
            const stars = repo?.stars ?? 0;
            const githubUrl = repo?.repo_url || "";

            return (
              <article
                className="work-card"
                key={work.id}
                onClick={() => handleCardClick(work.id)}
                style={{ cursor: "pointer" }}
              >
                <div className="card-top">
                  <span className="archive-num">#{work.id}</span>
                  <span className="year">★ {stars}</span>
                </div>
                <div className="card-image-wrap">
                  <img src={work.image_url} alt={work.title} />
                </div>
                <div className="card-bottom">
                  <div className="text-group">
                    <span className="category-label">
                      {Array.isArray(work.categories)
                        ? work.categories.join(", ")
                        : work.categories}
                    </span>
                    <h3 className="project-title">{work.title}</h3>
                  </div>
                  {githubUrl && (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="arrow-link"
                      // 이벤트 버블링 방지
                      onClick={(e) => e.stopPropagation()}
                    >
                      ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        /* Works Display (Table Mode) */
        <section className="works-table">
          <table>
            <thead>
              <tr>
                <th>REF ID</th>
                <th>STARS</th>
                <th>PROJECT</th>
                <th>CATEGORIES</th>
                <th>REPOSITORY</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((work) => {
                // 💡 테이블 모드에서도 repository 하위 메타데이터 추출
                const repo = work.repository;
                const stars = repo?.stars ?? 0;
                const githubUrl = repo?.repo_url || "";

                return (
                  <tr
                    key={work.id}
                    onClick={() => handleCardClick(work.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <td>#{work.id}</td>
                    <td>★ {stars}</td>
                    <td className="bold">{work.title}</td>
                    <td>
                      {Array.isArray(work.categories)
                        ? work.categories.join(", ")
                        : work.categories}
                    </td>
                    <td>
                      {githubUrl ? (
                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          // 이벤트 버블링 방지
                          onClick={(e) => e.stopPropagation()}
                        >
                          EXPLORE ↗
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}

      {/* Curatorial Breakdown Section */}
      <section className="breakdown-section">
        <div className="section-header">
          <div>
            <span className="sub-label">02 // ARCHIVE TELEMETRY</span>
            <h2 className="section-title">ENGINEERING BREAKDOWN.</h2>
          </div>
          <div className="metrics-summary">
            <div className="summary-item">
              <span className="label">TOTAL ARCHIVED</span>
              <span className="value">
                {isLoading ? (
                  "--"
                ) : (
                  <SlotNumber
                    target={breakdownMetrics.totalRepos}
                    padLength={2}
                  />
                )}
              </span>
            </div>
            <div className="summary-item">
              <span className="label">UNIQUE STACKS</span>
              <span className="value">
                {isLoading ? (
                  "--"
                ) : (
                  <SlotNumber
                    target={breakdownMetrics.uniqueStackCount}
                    padLength={2}
                  />
                )}
              </span>
            </div>
            <div className="summary-item">
              <span className="label">LIVE DEPLOYED</span>
              <span className="value">
                {isLoading ? (
                  "--"
                ) : (
                  <SlotNumber
                    target={breakdownMetrics.deployedCount}
                    padLength={2}
                  />
                )}
              </span>
            </div>
          </div>
        </div>

        <div className="breakdown-grid">
          {breakdownMetrics.cards.map((card) => (
            <div className="breakdown-card" key={card.id}>
              <div className="card-header">
                <span>{card.indexLabel}</span>
                <span className="percent">{card.percent}%</span>
              </div>
              <div className="progress-bar-wrap">
                <div
                  className="progress-fill"
                  style={{ width: `${card.percent}%` }}
                />
              </div>
              <p className="desc">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA Banner */}
      <section className="reserve-banner">
        <div className="banner-left">
          {/* <span className="sub-tag">
            03 // TECHNICAL INQUIRY &amp; COLLABORATION
          </span> */}
          <h2>ASK FOR COLLABORATION.</h2>
          <p>AI 어시스턴트를 통해 협업 가능 여부를 바로 문의해 보세요.</p>
        </div>
        <div className="banner-right">
          <Link href="/contact" className="cta-btn">
            CONTACT AI ASSISTANT ↗
          </Link>
        </div>
      </section>
    </div>
  );
}
