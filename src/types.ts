import type { ComponentType } from "react";

export type LangCode = "zh" | "en";

export interface EpisodeMeta {
  id: string;
  chapterZh: string;
  chapterEn: string;
  titleZh: string;
  titleEn: string;
  ready: boolean;
  embedPath?: string;
  embedPathZh?: string;
  embedPathEn?: string;
  pdfZh?: string;
  pdfEn?: string;
}

export interface UiLabels {
  pdfGuide: string;
  pdfGuideFallbackZh: string;
  openFullscreen: string;
}

export interface EpisodeViewProps {
  lang: LangCode;
  episode: EpisodeMeta;
}

export type EpisodeComponent = ComponentType<EpisodeViewProps>;
