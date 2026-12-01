import { useState, useCallback, useEffect, useRef } from "react";
import { ABOUT_PROFILE, EXPERIENCE_TIMELINE } from "@/constants";
import { useProjects } from "@/hooks";
import { ToastType } from "@/components/Toast";

export function useAboutPage() {
  const { projects, isLoading: isProjectsLoading } = useProjects();

  const [toastState, setToastState] = useState<{
    open: boolean;
    message: string;
    type: ToastType;
  }>({
    open: false,
    message: "",
    type: "success",
  });

  const triggerToast = useCallback(
    (message: string, type: ToastType = "success") => {
      setToastState({ open: true, message, type });
    },
    [],
  );

  const handleCloseToast = useCallback(() => {
    setToastState((prev) => ({ ...prev, open: false }));
  }, []);

  /**
   * 이메일 주소 클립보드 복사 핸들러
   */
  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(ABOUT_PROFILE.contact.email);
      triggerToast(
        `이메일 주소가 복사되었습니다: ${ABOUT_PROFILE.contact.email}`,
        "success",
      );
    } catch {
      triggerToast("클립보드 복사에 실패했습니다.", "danger");
    }
  }, [triggerToast]);

  /**
   * 준비 중인 링크/기능 안내 핸들러
   */
  const handleComingSoon = useCallback(
    (e: React.MouseEvent, label: string) => {
      e.preventDefault();
      triggerToast(`${label} 기능은 현재 준비 중입니다.`, "warning");
    },
    [triggerToast],
  );

  // 아카이빙된 프로젝트 개수 포맷팅 (2자리 패딩)
  const archivedCountDisplay = isProjectsLoading
    ? "--"
    : String(projects.length).padStart(2, "0");

  const [activeGroupId, setActiveGroupId] = useState<string | null>(
    EXPERIENCE_TIMELINE[0]?.id ?? null,
  );
  const groupRefs = useRef(new Map());

  const setGroupRef = useCallback(
    (id: string) => (el: HTMLDivElement | null) => {
      if (el) {
        groupRefs.current.set(id, el);
      } else {
        groupRefs.current.delete(id);
      }
    },
    [],
  );

  /**
   * 타임라인 그룹 스크롤 감지
   */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-group-id");
            if (id) setActiveGroupId(id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.1,
      },
    );

    groupRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /**
   * 섹션 및 카드 스크롤 출력 감지
   */
  useEffect(() => {
    const targets = document.querySelectorAll(".about-container [data-reveal]");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
          }
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  return {
    archivedCountDisplay,
    toastState,
    handleCloseToast,
    handleCopyEmail,
    handleComingSoon,
    activeGroupId,
    setGroupRef,
  };
}
