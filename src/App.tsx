import { useEffect, useMemo, useState } from "react";
import catalog from "./config/seriesCatalog.json";
import { EmbeddedLabFrame } from "./components/EmbeddedLabFrame";
import { EpisodeActionBar } from "./components/EpisodeActionBar";
import { EpisodePlaceholder } from "./components/EpisodePlaceholder";
import { SidebarNav } from "./components/SidebarNav";
import { EPISODE_REGISTRY } from "./episodes/registry";
import type { EpisodeMeta, LangCode, UiLabels } from "./types";

function parseEpisodeId(): string {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const [pathPart] = raw.split("?");
  const matched = catalog.episodes.find((item) => item.id === pathPart);
  return matched ? matched.id : catalog.episodes[0].id;
}

function groupByChapter(episodes: EpisodeMeta[]): Array<[string, EpisodeMeta[]]> {
  const grouped = new Map<string, EpisodeMeta[]>();
  for (const ep of episodes) {
    const list = grouped.get(ep.chapterZh) ?? [];
    list.push(ep);
    grouped.set(ep.chapterZh, list);
  }
  return Array.from(grouped.entries());
}

function resolveEmbedPath(episode: EpisodeMeta): string | undefined {
  const raw = episode.embedPathZh ?? episode.embedPath;
  if (!raw) {
    return undefined;
  }
  const sep = raw.includes("?") ? "&" : "?";
  return `${raw}${sep}lang=zh`;
}

export function App() {
  const lang: LangCode = "zh";
  const [activeId, setActiveId] = useState<string>(parseEpisodeId);

  useEffect(() => {
    window.location.hash = `#/${activeId}`;
  }, [activeId]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveId(parseEpisodeId());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const episodes = catalog.episodes as EpisodeMeta[];
  const chapters = useMemo(() => groupByChapter(episodes), [episodes]);
  const activeEpisode = episodes.find((ep) => ep.id === activeId) ?? episodes[0];
  const labels = catalog.ui[lang] as UiLabels;
  const ActiveComponent = EPISODE_REGISTRY[activeEpisode.id] ?? EpisodePlaceholder;
  const activeEmbedPath = resolveEmbedPath(activeEpisode);
  const isEmbedded = Boolean(activeEmbedPath);

  return (
    <div className="app-shell">
      <SidebarNav
        brandTitle={catalog.brand[lang]}
        activeId={activeId}
        chapters={chapters}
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
            title={activeEpisode.titleZh}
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
