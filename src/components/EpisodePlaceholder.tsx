import type { EpisodeViewProps } from "../types";

export function EpisodePlaceholder({ lang, episode }: EpisodeViewProps) {
  const title = lang === "zh" ? episode.titleZh : episode.titleEn;
  const heading = lang === "zh" ? "本集交互实验室即将上线" : "Interactive Sandbox Coming Soon";
  const body =
    lang === "zh"
      ? "本集视频与配套 PPT 过审后，AI Studio Build 生成的独立交互模块将直接插入此处并自动发布。"
      : "Once this episode's video and deck pass QC, its interactive sandbox module plugs straight into this route.";

  return (
    <section className="card">
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      <p style={{ color: "var(--purple)", fontWeight: 700 }}>{heading}</p>
      <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>{body}</p>
    </section>
  );
}
