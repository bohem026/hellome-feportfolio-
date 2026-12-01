"use client";

import React from "react";
import { useWorksPage } from "@/hooks";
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
            <span className="sub-label">/06 — METRICS</span>
            <h2 className="section-title">CURATORIAL BREAKDOWN</h2>
          </div>
          <div className="metrics-summary">
            <div className="summary-item">
              <span className="label">TOTAL REPOS</span>
              <span className="value">{totalCount}</span>
            </div>
            <div className="summary-item">
              <span className="label">GLOBAL REGIONS</span>
              <span className="value">06</span>
            </div>
            <div className="summary-item">
              <span className="label">RECOGNITIONS</span>
              <span className="value">19</span>
            </div>
          </div>
        </div>

        <div className="breakdown-grid">
          <div className="breakdown-card">
            <div className="card-header">
              <span>01 / BRAND</span>
              <span className="percent">45%</span>
            </div>
            <div className="progress-bar-wrap">
              <div className="progress-fill" style={{ width: "45%" }}></div>
            </div>
            <p className="desc">
              14 Major corporate & cultural identity packages executed.
            </p>
          </div>

          <div className="breakdown-card">
            <div className="card-header">
              <span>02 / ENGINEERING</span>
              <span className="percent">30%</span>
            </div>
            <div className="progress-bar-wrap">
              <div className="progress-fill" style={{ width: "30%" }}></div>
            </div>
            <p className="desc">
              WebGL engines, bespoke headless architectures, and design tokens.
            </p>
          </div>

          <div className="breakdown-card">
            <div className="card-header">
              <span>03 / MOTION</span>
              <span className="percent">15%</span>
            </div>
            <div className="progress-bar-wrap">
              <div className="progress-fill" style={{ width: "15%" }}></div>
            </div>
            <p className="desc">
              Realtime audio-reactive visualizers & dynamic typography.
            </p>
          </div>

          <div className="breakdown-card">
            <div className="card-header">
              <span>04 / SPATIAL</span>
              <span className="percent">10%</span>
            </div>
            <div className="progress-bar-wrap">
              <div className="progress-fill" style={{ width: "10%" }}></div>
            </div>
            <p className="desc">
              Physical spatial installations and architectural scenography.
            </p>
          </div>
        </div>
      </section>

      {/* Reserve CTA Banner */}
      <section className="reserve-banner">
        <div className="banner-left">
          <span className="sub-tag">TRANSACTION / COMMISSION</span>
          <h2>RESERVE A NEW SPECIMEN</h2>
          <p>
            Currently accepting project commissions for Q3/Q4. We review new
            commissions on a selective rolling basis.
          </p>
        </div>
        <div className="banner-right">
          <button className="cta-btn">SCHEDULE INTAKE →</button>
        </div>
      </section>
    </div>
  );
}
