export interface WorkProject {
  id: string;
  archiveNum: string;
  year: string;
  categoryTag: string;
  categoryLabel: string;
  title: string;
  imageUrl: string;
  linkUrl: string;
}

export type ViewMode = "grid" | "table";

export interface BreakdownCardItem {
  id: string;
  indexLabel: string;
  count: number;
  percent: number;
  description: string;
}

export interface WorksBreakdownMetrics {
  totalRepos: number;
  uniqueStackCount: number;
  deployedCount: number;
  cards: BreakdownCardItem[];
}
