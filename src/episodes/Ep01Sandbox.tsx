import { useState } from "react";
import ep01Data from "../config/ep01Data.json";
import type { EpisodeViewProps, LangCode } from "../types";

type Ep01Tab = "lab" | "matrix" | "quiz";

function AddressLab({ lang }: { lang: LangCode }) {
  const [oneBased, setOneBased] = useState(false);
  const [selectedOffset, setSelectedOffset] = useState(5);
  const [hashInput, setHashInput] = useState("1088049");
  const [hashKeys, setHashKeys] = useState<number[]>(ep01Data.initialHashKeys);

  const displayIdx = oneBased ? selectedOffset + 1 : selectedOffset;
  const addrDec = ep01Data.baseAddress + selectedOffset * ep01Data.elementBytes;
  const addrHex = `0x${addrDec.toString(16).toUpperCase()}`;
  const formula = oneBased
    ? `LOC(${displayIdx}) = 0x1000 + (${displayIdx} - 1) * ${ep01Data.elementBytes} = ${addrHex} (${addrDec})`
    : `LOC(${displayIdx}) = 0x1000 + ${displayIdx} * ${ep01Data.elementBytes} = ${addrHex} (${addrDec})`;

  const addHashKey = () => {
    const parsed = Number.parseInt(hashInput, 10);
    if (!Number.isFinite(parsed) || parsed < 0) return;
    setHashKeys((prev) => [...prev, parsed]);
  };

  const buckets: number[][] = Array.from({ length: ep01Data.hashBucketCount }, () => []);
  for (const key of hashKeys) {
    buckets[key % ep01Data.hashBucketCount].push(key);
  }

  return (
    <>
      <section className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <h3 style={{ margin: 0 }}>
            {lang === "zh" ? "0基 / 1基 顺序内存寻址计算器" : "0-Based vs 1-Based Memory Addressing Lab"}
          </h3>
          <button type="button" className="tab-btn active" onClick={() => setOneBased((v) => !v)}>
            {oneBased
              ? lang === "zh" ? "当前：1基位序（教材）" : "Mode: 1-Based Index"
              : lang === "zh" ? "当前：0基下标（C/Python）" : "Mode: 0-Based Index"}
          </button>
        </div>
        <div className="mem-strip">
          {Array.from({ length: ep01Data.cellCount }, (_, offset) => {
            const label = oneBased ? `[${offset + 1}]` : `[${offset}]`;
            const hex = `0x${(ep01Data.baseAddress + offset * ep01Data.elementBytes).toString(16).toUpperCase()}`;
            return (
              <button
                key={offset}
                type="button"
                className={`mem-cell${selectedOffset === offset ? " selected" : ""}`}
                onClick={() => setSelectedOffset(offset)}
              >
                <div style={{ fontWeight: 800 }}>{label}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>{hex}</div>
              </button>
            );
          })}
        </div>
        <div className="formula-banner">{formula}</div>
      </section>

      <section className="card">
        <h3 style={{ marginTop: 0 }}>
          {lang === "zh" ? "散列函数与拉链冲突模拟器（key % 7）" : "Hash Bucket & Chaining Collision Simulator (key % 7)"}
        </h3>
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          <input
            value={hashInput}
            onChange={(e) => setHashInput(e.target.value)}
            style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid var(--border)", width: 180 }}
          />
          <button type="button" className="tab-btn active" onClick={addHashKey}>
            {lang === "zh" ? "插入患者 ID" : "Insert Key"}
          </button>
        </div>
        <div style={{ display: "grid", gap: 6 }}>
          {buckets.map((chain, idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
              <span style={{ width: 72, fontWeight: 700, color: "var(--purple)" }}>Bucket {idx}</span>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {chain.length === 0 ? (
                  <span style={{ color: "var(--muted)" }}>NULL</span>
                ) : (
                  chain.map((val, cIdx) => (
                    <span
                      key={`${val}-${cIdx}`}
                      style={{
                        padding: "4px 10px",
                        borderRadius: 8,
                        background: chain.length > 1 ? "var(--red-soft)" : "var(--cyan-soft)",
                        color: chain.length > 1 ? "var(--red)" : "var(--cyan)",
                        fontWeight: 700,
                      }}
                    >
                      {val}
                    </span>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function OrthogonalMatrix({ lang }: { lang: LangCode }) {
  const [litRow, setLitRow] = useState<number>(2);
  const cols = lang === "zh" ? ep01Data.matrixColumns.zh : ep01Data.matrixColumns.en;

  return (
    <section className="card">
      <h3 style={{ marginTop: 0 }}>
        {lang === "zh" ? "4×4 逻辑结构 × 物理存储正交星图（点击行高亮）" : "4x4 Logical vs Physical Orthogonal Matrix"}
      </h3>
      <div className="matrix-grid">
        <div className="matrix-cell header">{lang === "zh" ? "逻辑 \\ 存储" : "Logic \\ Phys"}</div>
        {cols.map((col) => (
          <div key={col} className="matrix-cell header">{col}</div>
        ))}
        {ep01Data.matrixRows.map((row, rIdx) => {
          const cells = lang === "zh" ? row.cellsZh : row.cellsEn;
          return (
            <div key={row.labelEn} style={{ display: "contents" }}>
              <button
                type="button"
                className="matrix-cell row-head"
                style={{ cursor: "pointer" }}
                onClick={() => setLitRow(rIdx)}
              >
                {lang === "zh" ? row.labelZh : row.labelEn}
              </button>
              {cells.map((cell) => (
                <div key={cell} className={`matrix-cell${litRow === rIdx ? " lit" : ""}`}>
                  {cell}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Ep01Quiz({ lang }: { lang: LangCode }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  return (
    <section className="card">
      <h3 style={{ marginTop: 0 }}>
        {lang === "zh" ? "片尾 3 道核心真题自测" : "3 Rapid-Fire Concept Challenges"}
      </h3>
      {ep01Data.quizzes.map((q) => {
        const picked = answers[q.id];
        const options = lang === "zh" ? q.optionsZh : q.optionsEn;
        return (
          <div key={q.id} style={{ marginBottom: 20 }}>
            <p style={{ fontWeight: 700 }}>{q.id}. {lang === "zh" ? q.questionZh : q.questionEn}</p>
            {options.map((opt, idx) => {
              let cls = "quiz-option";
              if (picked !== undefined) {
                if (idx === q.answerIndex) cls += " correct";
                else if (idx === picked) cls += " wrong";
              }
              return (
                <button
                  key={opt}
                  type="button"
                  className={cls}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                >
                  {opt}
                </button>
              );
            })}
            {picked !== undefined && (
              <div style={{ fontSize: 13, color: "var(--cyan)", padding: "8px 12px", background: "var(--cyan-soft)", borderRadius: 10 }}>
                {lang === "zh" ? q.explainZh : q.explainEn}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

export function Ep01Sandbox({ lang, episode }: EpisodeViewProps) {
  const [tab, setTab] = useState<Ep01Tab>("lab");
  const title = lang === "zh" ? episode.titleZh : episode.titleEn;

  return (
    <div>
      <header className="card" style={{ borderTop: "4px solid var(--purple)" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--purple)", marginBottom: 6 }}>
          {lang === "zh" ? episode.chapterZh : episode.chapterEn}
        </div>
        <h1 style={{ margin: "0 0 8px", fontSize: 26 }}>{title}</h1>
        <p style={{ margin: 0, color: "var(--muted)" }}>
          {lang === "zh"
            ? "亲手验证 0基/1基 寻址公式、散列拉链冲突与 4×4 正交映射星图"
            : "Experiment with 0-based/1-based addressing, hash collision chaining, and the 4x4 orthogonal matrix."}
        </p>
      </header>

      <div className="tab-bar">
        <button type="button" className={`tab-btn${tab === "lab" ? " active" : ""}`} onClick={() => setTab("lab")}>
          {lang === "zh" ? "交互实验室" : "Interactive Lab"}
        </button>
        <button type="button" className={`tab-btn${tab === "matrix" ? " active" : ""}`} onClick={() => setTab("matrix")}>
          {lang === "zh" ? "4×4 正交星图" : "4x4 Matrix"}
        </button>
        <button type="button" className={`tab-btn${tab === "quiz" ? " active" : ""}`} onClick={() => setTab("quiz")}>
          {lang === "zh" ? "真题自测" : "Quiz"}
        </button>
      </div>

      {tab === "lab" && <AddressLab lang={lang} />}
      {tab === "matrix" && <OrthogonalMatrix lang={lang} />}
      {tab === "quiz" && <Ep01Quiz lang={lang} />}
    </div>
  );
}
