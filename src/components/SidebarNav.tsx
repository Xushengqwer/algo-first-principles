import type { EpisodeMeta } from "../types";

interface SidebarNavProps {
  brandTitle: string;
  activeId: string;
  chapters: Array<[string, EpisodeMeta[]]>;
  onSelectEpisode: (epId: string) => void;
}

export function SidebarNav({
  brandTitle,
  activeId,
  chapters,
  onSelectEpisode,
}: SidebarNavProps) {
  return (
    <aside className="sidebar">
      <div className="brand-box">
        <h2 className="brand-title">{brandTitle}</h2>
      </div>
      {chapters.map(([chapterName, items]) => (
        <div key={chapterName}>
          <div className="chapter-heading">{chapterName}</div>
          {items.map((ep) => (
            <button
              key={ep.id}
              type="button"
              className={`ep-nav-btn${ep.id === activeId ? " active" : ""}`}
              onClick={() => onSelectEpisode(ep.id)}
            >
              <span>{ep.titleZh}</span>
              <span className={`status-dot ${ep.ready ? "ready" : "soon"}`} />
            </button>
          ))}
        </div>
      ))}
    </aside>
  );
}
