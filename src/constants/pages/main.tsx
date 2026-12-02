import Link from "next/link";
import { WorkItem, ProcessItem, FAQItem } from "@/types";

export const FEATURED_WORKS: WorkItem[] = [
  {
    id: "01",
    category: "ARCH-01 / FRONTEND ARCHITECTURE",
    title: "HUNTER YEANY RACING",
    description:
      "Comprehensive telemetry dashboard and real-time kinetic digital identity for Formula motorsport driver.",
    imageUrl:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80",
    linkUrl: "#",
  },
  {
    id: "02",
    category: "CASE 02 / IDENTITY & E-COMMERCE",
    title: "VELOCE ATELIER",
    description:
      "Art direction and spatial digital storefront for contemporary industrial ceramic studio based in Zurich.",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    linkUrl: "#",
  },
  {
    id: "03",
    category: "TYPE 003 / DIGITAL SYSTEM",
    title: "WALKER SOUND LAB",
    description:
      "Generative waveform acoustic interface and bespoke variable typography engine for spatial audio brand.",
    imageUrl:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
    linkUrl: "#",
  },
];

export const PROCESS_STEPS: ProcessItem[] = [
  {
    step: "/ 01",
    title: "DISCOVERY",
    description:
      "Deconstructing foundational business intent, ecosystem benchmarks, and user behavioral archetypes before lines are drawn.",
    phase: "PHASE_01",
  },
  {
    step: "/ 02",
    title: "RESEARCH",
    description:
      "Synthesizing visual culture, architectural typography, and technical stack ergonomics into a comprehensive briefing index.",
    phase: "PHASE_02",
  },
  {
    step: "/ 03",
    title: "DESIGN",
    description:
      "Radical spatial composition, microscopic grid systems, motion prototypes, and deliberate visual tension.",
    phase: "PHASE_03",
  },
  {
    step: "/ 04",
    title: "DEVELOPMENT",
    description:
      "Pixel-exact translation utilizing Next.js, semantic clean architectures, responsive kinetics, and microsecond render paths.",
    phase: "PHASE_04",
  },
  {
    step: "/ 05",
    title: "VALIDATION",
    description:
      "Stress-testing viewport breakpoints, accessibility vectors, typography responsiveness, and performance profiling.",
    phase: "PHASE_05",
  },
  {
    step: "/ 06",
    title: "EVOLVE",
    description:
      "Ongoing creative guardianship, brand evolution tooling, design system scalability, and ongoing optimization cycles.",
    phase: "PHASE_06",
  },
];

/* ==========================================================================
   BELOW: CONSTANTS FOR MAIN SECTION RENEWAL
   ========================================================================== */
export const KINETIC_KEYWORDS = [
  "RESILIENT",
  "SCALABLE",
  "INTERACTIVE",
  "MODULAR",
];

export const TECH_STACK_ITEMS = [
  { name: "REACT", slug: "react" },
  { name: "NEXT.JS", slug: "nextdotjs" },
  { name: "TYPESCRIPT", slug: "typescript" },
  { name: "JAVASCRIPT", slug: "javascript" },
  { name: "HTML5", slug: "html5" },
  { name: "SASS / SCSS", slug: "sass" },
  { name: "SUPABASE", slug: "supabase" },
  { name: "POSTGRESQL", slug: "postgresql" },
  { name: "NODE.JS", slug: "nodedotjs" },
  { name: "EXPRESS", slug: "express" },
  { name: "OPENAI API", slug: "openai" },
  { name: "MUI", slug: "mui" },
  { name: "D3.JS", slug: "d3" },
  { name: "DOCKER", slug: "docker" },
  { name: "GIT", slug: "git" },
  { name: "FIGMA", slug: "figma" },
];

export const DOSSIER_TERMINAL_ENTRIES = [
  {
    cmd: "$ whoami --role",
    text: "주후산 (Joo Husan) — Frontend Systems Engineer.\n사용자 경험의 디테일과 예측 가능한 데이터 아키텍처를 설계합니다.",
  },
  {
    cmd: "$ cat ./education/background.log",
    text: "홍익대학교 컴퓨터공학과 전공 및 이스트소프트(ESTsoft)\n오르미 프론트엔드 13기 과정 수료 · 실전 웹 서비스 설계 및 배포 주도.",
  },
  {
    cmd: "$ inspect --core-stack",
    text: "React · Next.js · TypeScript · SCSS module.\n픽셀 단위 그리드 디자인과 Lighthouse 웹 접근성 및 성능 최적화를 지향합니다.",
  },
  {
    cmd: "$ run --serverless-ai-pipeline",
    text: "Supabase (PostgreSQL, Auth) · OpenAI API.\n데이터 동기화부터 AI 자동 요약, 실시간 응대 챗봇까지 엔드투엔드 구축.",
  },
];

export const ENGINEERING_FAQS = [
  {
    id: 1,
    question:
      "프론트엔드 개발에서 가장 중요하게 생각하는 역량과 설계 원칙은 무엇인가요?",
    answer:
      "변화하는 요구사항에도 흔들리지 않는 확장성과 짜임새 있는 구조입니다. 기획 의도를 컴포넌트 단위로 분해하고, 상태와 데이터 흐름을 투명하게 설계해 팀원 누구나 이해하고 유지보수하기 좋은 프로덕트를 만드는 데 집중합니다.",
  },
  {
    id: 2,
    question:
      "화면 구현 외에 백엔드 연동이나 새로운 기능 도입에도 유연하게 대응할 수 있나요?",
    answer:
      "네, 기획부터 시스템 설계, UI 구현, 서버·DB 연동, 실제 배포 검증까지 1인 개발과 팀 리딩을 통해 전 과정을 주도해 본 경험이 있습니다. 필요한 기술이라면 빠르게 학습해 서비스에 녹여내며, 끝까지 문제를 해결해 프로덕트의 완성도와 신뢰를 높입니다.",
  },
  {
    id: 3,
    question:
      "프로젝트별 트러블슈팅 과정과 실제 코드 커밋 이력은 어디서 확인하나요?",
    answer: (
      <>
        <Link href="/works" className="faq-inline-link">
          여기
        </Link>
        를 클릭하시면, 각 프로젝트의 상세 명세와 트러블슈팅 리포트는 물론 실시간
        커밋 히스토리 및 기술 태그를 직접 확인하실 수 있습니다.
      </>
    ),
  },
  {
    id: 4,
    question: "현재 채용 포지션 제안이나 프로젝트 협업 문의가 가능한가요?",
    answer: (
      <>
        현재 프론트엔드 엔지니어 포지션 합류 및 프로덕트 협업 제안 모두 열려
        있습니다.{" "}
        <Link href="/contact" className="faq-inline-link">
          여기
        </Link>
        를 클릭하시면, 협업 제안 도우미 챗봇으로 연결됩니다.
      </>
    ),
  },
];
