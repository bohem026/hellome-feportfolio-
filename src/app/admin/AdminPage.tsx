"use client";

import React from "react";
import { useAdminPage } from "@/hooks";
import { AdminAuthModal } from "@/components/AdminAuthModal";
import { ConfirmModal } from "@/components/ConfirmModal";
import { RepoImportModal } from "@/components/RepoImportModal";
import { ProjectEditModal } from "@/components/ProjectEditModal";
import { Toast } from "@/components/Toast";
import "./AdminPage.scss";

export function AdminPage() {
  const {
    isAuthLoading,
    isAuthenticated,
    isAuthModalOpen,
    isGithubConnected,
    isDataVisible,
    githubUser,
    isGithubDisconnectModalOpen,
    isGithubSessionExpiredModalOpen,
    isRepoModalOpen,
    setIsRepoModalOpen,
    repositories,
    isRepoLoading,
    toastState,
    projects,
    inquiries,
    selectedInquiry,
    expandedInquiryId,
    isSyncAll,
    activeTab,
    setActiveTab,
    isArchiving,
    archivingStep,
    handleCloseToast,
    handleConnectGithub,
    fetchGithubRepositories,
    handleArchiveRepo,
    handleOpenDisconnectModal,
    handleCloseDisconnectModal,
    handleConfirmDisconnectGithub,
    handleConfirmReconnectGithub,
    handleCancelReconnectGithub,
    handleAuthSuccess,
    handleAuthFailure,
    handleDeleteProject,
    handleToggleStatus,
    handleToggleInquiryAccordion,
    handleSyncAllRepos,
    handleRemoveInquiry,
    // 추가: 프로젝트 수정 모달 관련 핸들러
    isEditModalOpen,
    editingProject,
    handleOpenEditModal,
    handleCloseEditModal,
    handleUpdateProject,
    resumeDoc,
    isResumeLoading,
    isResumeUploading,
    resumeInputRef,
    handleUploadResume,
    handleResumeInputChange,
  } = useAdminPage();

  return (
    <div className="admin-container">
      {/* 관리자 인증 모달 */}
      {/* 추가: 세션 검수가 끝난 경우에만 로그인 모달 팝업_ 점멸 현상 방지 */}
      {!isAuthLoading && (
        <AdminAuthModal
          isOpen={!isAuthenticated && isAuthModalOpen}
          onSuccess={handleAuthSuccess}
          onFailure={handleAuthFailure}
        />
      )}

      {/* GitHub 연동 해제 모달: 최고 단계 경고 */}
      <ConfirmModal
        isOpen={isGithubDisconnectModalOpen}
        title="GITHUB ACCOUNT DISCONNECT"
        message="GitHub 연동이 해제됩니다. 연동이 해제되면 아카이빙 중인 레포지토리 목록도 즉시 초기화됩니다. 계속 진행하시겠습니까?"
        confirmText="UNLINK"
        cancelText="CANCEL"
        type="danger"
        onConfirm={handleConfirmDisconnectGithub}
        onCancel={handleCloseDisconnectModal}
      />

      {/* GitHub 세션 만료 재인증 안내 모달 */}
      {isGithubSessionExpiredModalOpen && (
        <ConfirmModal
          isOpen={isGithubSessionExpiredModalOpen}
          title="GITHUB SESSION EXPIRED"
          message={`Github 세션이 만료되었습니다. 레포지토리 목록을 불러오기 위해 다시 인증을 진행하시겠습니까?`}
          confirmText="CONTINUE"
          cancelText="CANCEL"
          onConfirm={handleConfirmReconnectGithub}
          onCancel={handleCancelReconnectGithub}
        />
      )}

      {/* 레포지토리 가져오기 모달 */}
      <RepoImportModal
        isOpen={isRepoModalOpen}
        isLoading={isRepoLoading}
        isArchiving={isArchiving}
        archivingStep={archivingStep}
        repositories={repositories}
        onClose={() => setIsRepoModalOpen(false)}
        onArchive={handleArchiveRepo}
      />

      {/* 프로젝트 수정 모달 */}
      <ProjectEditModal
        isOpen={isEditModalOpen}
        project={editingProject}
        onClose={handleCloseEditModal}
        onSave={handleUpdateProject}
      />

      {/* Toast 알림 */}
      <Toast
        open={toastState.isOpen}
        message={toastState.message}
        type={toastState.type}
        onClose={handleCloseToast}
      />

      {/* 배경 레이아웃 (인증 미완료 시 스켈레톤 UI 적용) */}
      <div className={`admin-layout ${!isDataVisible ? "skeleton-mode" : ""}`}>
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <span className="sidebar-title">CMS OPERATING CORE</span>
          <ul>
            <li
              className={activeTab === "overview" ? "active" : ""}
              onClick={() => setActiveTab("overview")}
            >
              [01] Overview
            </li>
            <li
              className={activeTab === "projects" ? "active" : ""}
              onClick={() => setActiveTab("projects")}
            >
              [02] Projects Library
            </li>
            <li
              className={activeTab === "inquiries" ? "active" : ""}
              onClick={() => setActiveTab("inquiries")}
            >
              [03] Client Inquiries
            </li>
          </ul>
        </aside>

        {/* Main Dashboard Panel */}
        <main className="admin-main">
          {/* Console Bar */}
          <div className="console-bar">
            <div className="console-status">
              <span>[CONSOLE CONTROL V4.1]</span>

              {/* GitHub Status Badge */}
              {isGithubConnected ? (
                <span className="github-badge connected">
                  ● GITHUB: CONNECTED
                </span>
              ) : (
                <span className="github-badge disconnected">
                  ○ GITHUB: DISCONNECTED
                </span>
              )}
            </div>

            <div className="console-actions">
              {/* 숨겨진 PDF 파일 입력 요소 */}
              <input
                ref={resumeInputRef}
                type="file"
                accept="application/pdf"
                hidden
                disabled={
                  !isAuthenticated || !isGithubConnected || isResumeUploading
                }
                onChange={handleResumeInputChange}
              />

              {/* 1. Sync All 정사각형 아이콘 버튼 */}
              {/* 추가: 동기화 중에는 '...' 표시 */}
              {isGithubConnected && (
                <button
                  type="button"
                  className="btn-outline btn-square-icon"
                  disabled={isSyncAll || isRepoLoading}
                  onClick={handleSyncAllRepos}
                  title={
                    isSyncAll
                      ? "레포지토리 동기화 중..."
                      : "전체 레포지토리 동기화 (Sync All)"
                  }
                  aria-label="Sync All Repositories"
                >
                  {isSyncAll ? (
                    <span className="sync-dots" aria-hidden="true">
                      •••
                    </span>
                  ) : (
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                      <path d="M3 3v5h5" />
                      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                      <path d="M16 16h5v5" />
                    </svg>
                  )}
                </button>
              )}

              {/* 2. 이력서 업로드 버튼 */}
              <button
                type="button"
                className="btn-outline"
                disabled={
                  !isAuthenticated || !isGithubConnected || isResumeUploading
                }
                title={
                  !isGithubConnected
                    ? "GitHub 계정 연동 후 이력서를 업로드할 수 있습니다."
                    : resumeDoc
                      ? `현재 등록됨: ${resumeDoc.display_file_name} (${resumeDoc.file_size_label ?? "PDF"})`
                      : "등록된 이력서 없음"
                }
                onClick={() => resumeInputRef.current?.click()}
              >
                {isResumeUploading
                  ? "UPLOADING..."
                  : resumeDoc
                    ? "↻ RESUME PDF"
                    : "+ UPLOAD RESUME"}
              </button>

              {/* 3. 레포지토리 가져오기 버튼 */}
              <button
                type="button"
                className="btn-outline"
                disabled={!isGithubConnected || isRepoLoading || isSyncAll}
                onClick={fetchGithubRepositories}
              >
                {isRepoLoading ? "LOADING..." : "+ IMPORT REPO"}
              </button>

              {/* 4. GitHub 연동 / 연동 해제 정사각형 아이콘 버튼 */}
              {isGithubConnected ? (
                <button
                  type="button"
                  className="btn-solid btn-square-icon is-connected"
                  onClick={handleOpenDisconnectModal}
                  title={`GitHub 연동 해제 (${githubUser})`}
                  aria-label="Disconnect GitHub"
                >
                  {/* 연결 끊김 SVG 아이콘 */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71" />
                    <path d="m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71" />
                    <line x1="8" y1="2" x2="8" y2="5" />
                    <line x1="2" y1="8" x2="5" y2="8" />
                    <line x1="16" y1="19" x2="16" y2="22" />
                    <line x1="19" y1="16" x2="22" y2="16" />
                  </svg>
                </button>
              ) : (
                <div className="connect-btn-wrapper">
                  <button
                    type="button"
                    className="btn-solid btn-square-icon"
                    onClick={handleConnectGithub}
                    title="Connect GitHub Account"
                    aria-label="Connect GitHub Account"
                  >
                    {/* GitHub 대표 로고 SVG 아이콘 */}
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>

          <h1 className="page-title">EDITORIAL CMS.</h1>

          {/* Metrics Grid */}
          <div className="metrics-grid">
            <div className="metric-box">
              <span className="label">TOTAL IMPRESSIONS</span>
              <div className="value">{isDataVisible ? "48.2K" : "•••••"}</div>
              <span className="sub">↑ +14.8% TREND</span>
            </div>
            <div className="metric-box">
              <span className="label">ACTIVE CASE STUDIES</span>
              <div className="value">
                {isAuthenticated ? projects.length : "••"}
              </div>
              <span className="sub">INDEXED & PUBLISHED</span>
            </div>
            <div className="metric-box">
              <span className="label">PENDING INQUIRIES</span>
              <div className="value">{isDataVisible ? "07" : "••"}</div>
              <span className="sub">NEEDS REVIEW</span>
            </div>
            <div className="metric-box">
              <span className="label">RECRUITER INQUIRIES</span>
              <div className="value">
                {isDataVisible ? inquiries.length : "••"}
              </div>
              <span className="sub">JOB PROPOSALS</span>
            </div>
          </div>

          {/* Content Split: Projects Management & Inquiries Queue */}
          <div className="content-split">
            <div className="projects-management-section">
              <div className="section-title-bar">
                <span>[LIBRARY DISPATCH]</span>
                <span>
                  {isAuthenticated
                    ? `${projects.length} ITEMS RECORDED`
                    : "RESTRICTED"}
                </span>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>PREVIEW</th>
                      <th>PROJECT DETAILS</th>
                      <th>CATEGORY</th>
                      <th>STATUS</th>
                      <th>MANAGEMENT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isAuthenticated
                      ? projects.map((proj) => {
                          // 카테고리 쉼표 + 공백으로 구분
                          const formattedCategories = Array.isArray(
                            proj.categories,
                          )
                            ? proj.categories.join(", ")
                            : proj.categories || "-";

                          return (
                            <tr key={proj.id}>
                              <td>
                                <img
                                  src={proj.image_url}
                                  alt={proj.title}
                                  className="thumb"
                                />
                              </td>
                              <td>
                                <strong className="title">{proj.title}</strong>
                                <span className="id">
                                  ID: {proj.id} // {proj.status}
                                </span>
                              </td>
                              <td>
                                {/* 카테고리 쉼표 텍스트 출력 */}
                                <div className="category-tags">
                                  <span className="tag-badge-text">
                                    {formattedCategories}
                                  </span>
                                </div>
                              </td>
                              <td>
                                <span
                                  className={`status-badge-inline ${proj.status.toLowerCase()}`}
                                >
                                  ● {proj.status}
                                </span>
                              </td>
                              <td>
                                <div className="action-btns">
                                  {/* 수정: 상태 변경 버튼 -> 수정 모달 오픈 버튼 */}
                                  <button
                                    className="edit-btn"
                                    onClick={() => handleOpenEditModal(proj)}
                                  >
                                    수정
                                  </button>
                                  <button
                                    className="delete"
                                    onClick={() => handleDeleteProject(proj.id)}
                                  >
                                    삭제
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      : [1, 2, 3].map((idx) => (
                          <tr key={idx} className="skeleton-row">
                            <td>
                              <div className="skeleton-box thumb-box" />
                            </td>
                            <td>
                              <div className="skeleton-box text-box-long" />
                              <div className="skeleton-box text-box-short" />
                            </td>
                            <td>
                              <div className="skeleton-box text-box-short" />
                            </td>
                            <td>
                              <div className="skeleton-box badge-box" />
                            </td>
                            <td>
                              <div className="skeleton-box btn-box" />
                            </td>
                          </tr>
                        ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Inquiries Queue Section */}
            <section className="admin-inquiries-section">
              <div className="inquiries-header">
                <div>
                  <span className="section-index">
                    // INBOUND TRANSMISSIONS
                  </span>
                  <h2>RECRUITMENT &amp; PROJECT INQUIRIES</h2>
                </div>
                {isAuthenticated && isGithubConnected && (
                  <span className="unread-counter">
                    UNREAD: {inquiries.filter((i) => !i.is_read).length} /
                    TOTAL: {inquiries.length}
                  </span>
                )}
              </div>

              {/* 1. 관리자 모달 인증 전: 스켈레톤 UI */}
              {!isAuthenticated ? (
                <div className="inquiry-skeleton-list">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="inquiry-skeleton-row">
                      <div className="skeleton-bar w-30" />
                      <div className="skeleton-bar w-40" />
                      <div className="skeleton-bar w-15" />
                    </div>
                  ))}
                </div>
              ) : !isGithubConnected ? (
                /* 2. 관리자 인증 완료 */
                /* GitHub 미연동 상태인 경우-> 보안 안내 및 GitHub 연동 CTA  */
                <div className="inquiry-auth-gate-box">
                  <span className="gate-badge">SECURITY &amp; RLS GATE</span>
                  <h3>GITHUB OAUTH AUTHENTICATION REQUIRED</h3>
                  {/* <p>
                    GitHub 계정을 연동하여 전체 문의 내역을 열람하고 관리할 수
                    있습니다.
                  </p> */}
                  <button
                    type="button"
                    className="btn-connect-github-cta"
                    onClick={handleConnectGithub}
                  >
                    CONNECT GITHUB ACCOUNT →
                  </button>
                </div>
              ) : inquiries.length === 0 ? (
                /* 3. 연동 완료 후 데이터 없음 */
                <div className="inquiry-empty-box">
                  <span>NO INBOUND INQUIRIES RECORDED YET.</span>
                </div>
              ) : (
                /* 4. 연동 완료 후 아코디언 목록 출력 */
                <div className="inquiry-accordion-list">
                  {inquiries.map((inquiry) => {
                    const isExpanded = expandedInquiryId === inquiry.id;

                    return (
                      <div
                        key={inquiry.id}
                        className={`inquiry-accordion-item ${
                          inquiry.is_read ? "is-read" : "is-unread"
                        } ${isExpanded ? "is-expanded" : ""}`}
                      >
                        {/* 아코디언 헤더 */}
                        <button
                          type="button"
                          className="accordion-trigger"
                          onClick={() => handleToggleInquiryAccordion(inquiry)}
                          aria-expanded={isExpanded}
                        >
                          <div className="col-sender">
                            {!inquiry.is_read ? (
                              <span className="status-pill is-new">NEW</span>
                            ) : (
                              <span className="status-pill is-checked">
                                READ
                              </span>
                            )}
                            <strong className="sender-name">
                              {inquiry.sender_name}
                            </strong>
                          </div>

                          <span
                            className="col-email"
                            title={inquiry.sender_email}
                          >
                            {inquiry.sender_email}
                          </span>

                          <div className="col-date-arrow">
                            <span className="sent-date">
                              {new Date(inquiry.created_at).toLocaleDateString(
                                "ko-KR",
                                {
                                  year: "numeric",
                                  month: "2-digit",
                                  day: "2-digit",
                                },
                              )}
                            </span>
                            <span className="accordion-arrow">
                              {isExpanded ? "▲" : "▼"}
                            </span>
                          </div>
                        </button>

                        {/* 아코디언 바디 */}
                        {isExpanded && (
                          <div className="accordion-panel">
                            <div className="panel-meta-label">
                              // MESSAGE PAYLOAD &amp; DISPATCH DETAILS
                            </div>
                            <pre className="message-body">
                              {inquiry.message}
                            </pre>

                            <div className="panel-actions">
                              <a
                                href={`mailto:${inquiry.sender_email}?subject=[Re] 프론트엔드 엔지니어 주후산입니다.`}
                                className="btn-reply-mail"
                              >
                                REPLY VIA EMAIL ↗
                              </a>
                              <button
                                type="button"
                                className="btn-delete-inquiry"
                                onClick={() => handleRemoveInquiry(inquiry.id)}
                              >
                                DELETE RECORD
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
