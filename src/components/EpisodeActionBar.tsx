import type { EpisodeMeta, LangCode, UiLabels } from "../types";

interface EpisodeActionBarProps {
  lang: LangCode;
  episode: EpisodeMeta;
  labels: UiLabels;
}

export function EpisodeActionBar({ lang, episode, labels }: EpisodeActionBarProps) {
  const title = lang === "zh" ? episode.titleZh : episode.titleEn;
  const chapter = lang === "zh" ? episode.chapterZh : episode.chapterEn;
  const pdfHref = lang === "en" ? episode.pdfEn ?? episode.pdfZh : episode.pdfZh;
  const pdfLabel =
    lang === "en" && !episode.pdfEn && episode.pdfZh
      ? labels.pdfGuideFallbackZh
      : labels.pdfGuide;

  return (
    <header className="episode-action-bar">
      <div className="action-bar-meta">
        <span className="action-chapter-pill">{chapter}</span>
        <strong className="action-ep-title">{title}</strong>
      </div>
      <div className="action-bar-links">
        {pdfHref && (
          <a
            href={pdfHref}
            target="_blank"
            rel="noopener noreferrer"
            className="action-btn action-btn-primary"
          >
            {pdfLabel}
          </a>
        )}
        {episode.embedPath && (
          <a
            href={episode.embedPath}
            target="_blank"
            rel="noopener noreferrer"
            className="action-btn action-btn-outline"
          >
            {labels.openFullscreen}
          </a>
        )}
      </div>
    </header>
  );
}
