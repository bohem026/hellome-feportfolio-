"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProjects, useDebounce } from "@/hooks";
import { ViewMode, BreakdownCardItem, WorksBreakdownMetrics } from "@/types";

export function useWorksPage() {
  const router = useRouter();

  // Supabase 실시간 데이터 및 로딩
  // PUBLISHED 상태의 프로젝트만 가져오기
  const { projects, isLoading, error } = useProjects({ status: "PUBLISHED" });

  // 필터링 & UX
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  // Debounce: 검색어 입력 시 300ms Debounce 적용
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  /**
   * DB 프로젝트들의 categories 태그를 기반으로 동적 카테고리 생성
   */
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(projects.flatMap((p) => p.categories || [])),
    );
    return ["ALL", ...uniqueCategories];
  }, [projects]);

  /**
   * 카테고리 필터링 + 디바운스 검색어 적용
   */
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      // 카테고리 매칭
      // categories 배열에 선택된 카테고리가 포함되는지
      const matchCategory =
        selectedCategory === "ALL" ||
        project.categories?.includes(selectedCategory);

      // 검색어 매칭
      // 제목 또는 설명
      const query = debouncedSearchTerm.toLowerCase();
      const matchSearch =
        project.title.toLowerCase().includes(query) ||
        project.description?.toLowerCase().includes(query);

      return matchCategory && matchSearch;
    });
  }, [projects, selectedCategory, debouncedSearchTerm]);

  /**
   * 클릭 이벤트 추가: 세부 페이지로 이동
   * @param id
   */
  const handleCardClick = (id: number | string) => {
    router.push(`/works/${id}`);
  };

  /**===============================================================
   * hooks for analytics of stacks below
   =================================================================*/

  const breakdownMetrics: WorksBreakdownMetrics = useMemo(() => {
    const total = projects.length;
    const denominator = total > 0 ? total : 1;

    // 프로젝트별 스택 배열 정규화
    const getNormalizedStacks = (
      project: (typeof projects)[number],
    ): string[] => {
      const rawStacks =
        project.categories ||
        (project as { stacks?: string[] }).stacks ||
        (project as { languages?: string[] }).languages ||
        [];
      return rawStacks.map((s) => s.toLowerCase().trim());
    };

    // 고유 기술 스택 총 개수 집계
    const uniqueStackSet = new Set<string>();
    projects.forEach((p) => {
      getNormalizedStacks(p).forEach((st) => {
        if (st) uniqueStackSet.add(st);
      });
    });

    // 라이브 배포 URL 보유 프로젝트 수 집계
    const deployedCount = projects.filter((p) => {
      const candidate = p as {
        live_url?: string | null;
        demo_url?: string | null;
        deploy_url?: string | null;
      };
      return Boolean(
        candidate.live_url || candidate.demo_url || candidate.deploy_url,
      );
    }).length;

    // 특정 키워드군을 포함하는 프로젝트 수 계산
    const countByKeywords = (keywords: string[]) =>
      projects.filter((p) => {
        const stacks = getNormalizedStacks(p);
        const cats = (p.categories || []).map((c) => c.toLowerCase());
        const combined = [...stacks, ...cats];
        return keywords.some((kw) =>
          combined.some((item) => item.includes(kw)),
        );
      }).length;

    const rawTracks = [
      {
        id: "track-frontend",
        indexLabel: "01 // FRONTEND CORE",
        keywords: ["react", "next", "typescript", "javascript"],
        description: "ratio of frontend portfolio projects",
      },
      {
        id: "track-styling",
        indexLabel: "02 // UI & STYLING",
        keywords: ["html", "css", "scss", "tailwind", "renewal"],
        description: "ratio of web design portfolio projects",
      },
      {
        id: "track-backend-ai",
        indexLabel: "03 // SERVERLESS & AI",
        keywords: ["supabase", "openai", "postgres", "deno", "ai"],
        description: "ratio of fullstack portfolio projects",
      },
      {
        id: "track-gamedev",
        indexLabel: "04 // GAME & 3D ENGINE",
        keywords: ["unity", "c#", "shader", "hlsl", "unreal", "game"],
        description: "ratio of game development portfolio projects",
      },
    ];

    const cards: BreakdownCardItem[] = rawTracks.map((track) => {
      const count = countByKeywords(track.keywords);
      return {
        id: track.id,
        indexLabel: track.indexLabel,
        count,
        percent: total > 0 ? Math.round((count / denominator) * 100) : 0,
        description: track.description,
      };
    });

    return {
      totalRepos: total,
      uniqueStackCount: uniqueStackSet.size,
      deployedCount,
      cards,
    };
  }, [projects]);

  /**===============================================================
   * hooks for custom dropdown below
   =================================================================*/

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterDropdownRef = useRef<HTMLDivElement | null>(null);

  /**
   * 바깥 영역 클릭 시 드롭다운 닫기
   */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        filterDropdownRef.current &&
        !filterDropdownRef.current.contains(e.target as Node)
      ) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return {
    isLoading,
    error,
    projects,
    filteredProjects,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchTerm,
    setSearchTerm,
    viewMode,
    setViewMode,
    totalCount: projects.length,
    breakdownMetrics,
    handleCardClick,
    isFilterOpen,
    setIsFilterOpen,
    filterDropdownRef,
  };
}
