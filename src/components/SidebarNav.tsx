import type { EpisodeMeta, LangCode } from "../types";

interface SidebarNavProps {
  brandTitle: string;
  lang: LangCode;
  activeId: string;
  chapters: Array<[string, EpisodeMeta[]]>;
  onSelectLang: (lang: LangCode) => void;
  onSelectEpisode: (epId: string) => void;
}

export function SidebarNav({
  brandTitle,
  lang,
  activeId,
  chapters,
  onSelectLang,
  onSelectEpisode,
}: SidebarNavProps) {
  return (
    <aside className="sidebar">
      <div className="brand-box">
        <h2 className="brand-title">{brandTitle}</h2>
        <div className="lang-toggle">
          <button
            type="button"
            className={`lang-btn${lang === "zh" ? " active" : ""}`}
            onClick={() => onSelectLang("zh")}
          >
            中文
          </button>
          <button
            type="button"
            className={`lang-btn${lang === "en" ? " active" : ""}`}
            onClick={() => onSelectLang("en")}
          >
            EN
          </button>
        </div>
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
              <span>{lang === "zh" ? ep.titleZh : ep.titleEn}</span>
              <span className={`status-dot ${ep.ready ? "ready" : "soon"}`} />
            </button>
          ))}
        </div>
      ))}
    </aside>
  );
}
