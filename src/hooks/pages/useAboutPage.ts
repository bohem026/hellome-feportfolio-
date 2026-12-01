import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import { ABOUT_PROFILE, EXPERIENCE_TIMELINE } from "@/constants";
import { useProjects } from "@/hooks";
import { ToastType } from "@/components/Toast";

/**
 * 수치값이 포함된 문자열을 파싱하여 수치값과 접두/접미사를 분리
 * ex) "02+ YEARS" -> { target: 2, padLength: 2, prefix: "", suffix: "+ YEARS" }
 * @param raw
 * @returns
 */
function parseMetricSlot(raw: string) {
  const match = raw.match(/^(.*?)(\d+)(.*)$/);
  if (!match) {
    return { target: 0, padLength: 0, prefix: "", suffix: raw };
  }
  const [, prefix, numStr, suffix] = match;
  return {
    target: Number(numStr),
    padLength: numStr.length > 1 && numStr.startsWith("0") ? numStr.length : 0,
    prefix,
    suffix,
  };
}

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

  const [isCopied, setIsCopied] = useState(false);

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

  /**===============================================================
   * hooks for timeline scroll detection below
   =================================================================*/

  const trainingSlot = useMemo(
    () => parseMetricSlot(ABOUT_PROFILE.metrics.trainingPeriod),
    [],
  );
  const timezoneSlot = useMemo(
    () => parseMetricSlot(ABOUT_PROFILE.metrics.timezone),
    [],
  );
  const publishedProjectCount = projects?.length ?? 0;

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
   * 추가: 뷰포트 중앙 기준선에 가장 가까운 그룹을 activeGroupId로 설정
   */
  useEffect(() => {
    let ticking = false;

    const updateActiveGroup = () => {
      const viewportCenter = window.innerHeight * 0.45;
      let closestId: string | null = null;
      let minDistance = Infinity;

      groupRefs.current.forEach((el, id) => {
        const rect = el.getBoundingClientRect();
        // 화면에 조금이라도 보이는 카드 중에서 중앙 기준선과의 거리 계산
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const cardCenter = rect.top + rect.height / 2;
          const distance = Math.abs(viewportCenter - cardCenter);
          if (distance < minDistance) {
            minDistance = distance;
            closestId = id;
          }
        }
      });

      if (closestId) {
        setActiveGroupId(closestId);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveGroup);
        ticking = true;
      }
    };

    updateActiveGroup();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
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
    trainingSlot,
    timezoneSlot,
    publishedProjectCount,
    isProjectsLoading,
    isCopied,
  };
}
