import { useEffect, useMemo, useState } from "react";
import catalog from "./config/seriesCatalog.json";
import { EmbeddedLabFrame } from "./components/EmbeddedLabFrame";
import { EpisodeActionBar } from "./components/EpisodeActionBar";
import { EpisodePlaceholder } from "./components/EpisodePlaceholder";
import { SidebarNav } from "./components/SidebarNav";
import { EPISODE_REGISTRY } from "./episodes/registry";
import type { EpisodeMeta, LangCode, UiLabels } from "./types";

function parseHashRoute(): { epId: string; lang: LangCode } {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const [pathPart, queryPart] = raw.split("?");
  const params = new URLSearchParams(queryPart || "");
  const langParam = params.get("lang");
  const lang: LangCode = langParam === "en" ? "en" : "zh";
  const matched = catalog.episodes.find((item) => item.id === pathPart);
  return { epId: matched ? matched.id : catalog.episodes[0].id, lang };
}

function groupByChapter(episodes: EpisodeMeta[], lang: LangCode): Array<[string, EpisodeMeta[]]> {
  const grouped = new Map<string, EpisodeMeta[]>();
  for (const ep of episodes) {
    const key = lang === "zh" ? ep.chapterZh : ep.chapterEn;
    const list = grouped.get(key) ?? [];
    list.push(ep);
    grouped.set(key, list);
  }
  return Array.from(grouped.entries());
}

function resolveEmbedPath(episode: EpisodeMeta, lang: LangCode): string | undefined {
  if (lang === "zh") {
    return episode.embedPathZh ?? episode.embedPath;
  }
  return episode.embedPathEn ?? episode.embedPath;
}

export function App() {
  const initial = parseHashRoute();
  const [activeId, setActiveId] = useState<string>(initial.epId);
  const [lang, setLang] = useState<LangCode>(initial.lang);

  useEffect(() => {
    window.location.hash = `#/${activeId}?lang=${lang}`;
  }, [activeId, lang]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setActiveId(next.epId);
      setLang(next.lang);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const episodes = catalog.episodes as EpisodeMeta[];
  const chapters = useMemo(() => groupByChapter(episodes, lang), [episodes, lang]);
  const activeEpisode = episodes.find((ep) => ep.id === activeId) ?? episodes[0];
  const labels = catalog.ui[lang] as UiLabels;
  const ActiveComponent = EPISODE_REGISTRY[activeEpisode.id] ?? EpisodePlaceholder;
  const activeEmbedPath = resolveEmbedPath(activeEpisode, lang);
  const isEmbedded = Boolean(activeEmbedPath);

  return (
    <div className="app-shell">
      <SidebarNav
        brandTitle={catalog.brand[lang]}
        lang={lang}
        activeId={activeId}
        chapters={chapters}
        onSelectLang={setLang}
        onSelectEpisode={setActiveId}
      />
      <main className={`main-stage stage-with-bar${isEmbedded ? " embedded-mode" : ""}`}>
        <EpisodeActionBar
          lang={lang}
          episode={activeEpisode}
          labels={labels}
          activeEmbedPath={activeEmbedPath}
        />
        {activeEmbedPath ? (
          <EmbeddedLabFrame
            src={activeEmbedPath}
            title={lang === "zh" ? activeEpisode.titleZh : activeEpisode.titleEn}
          />
        ) : (
          <div className="native-stage-body">
            <ActiveComponent lang={lang} episode={activeEpisode} />
          </div>
        )}
      </main>
    </div>
  );
}
