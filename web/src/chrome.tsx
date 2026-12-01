import { useEffect, useState, type ReactNode } from "react";
import { shortAddress, useWallet } from "./wallet";

/** Shared layout, icons and charts for the Veilbooks apps. The same file lives in Desk, Steward and Rail; each app passes its own text and data. */
export type Kind = "desk" | "steward" | "rail";

/* ------------------------------------------------------------------ logo */

export function Logo({ size = 42 }: { kind?: Kind; size?: number }) {
  // One mark for the whole suite: a chunky V with a sealed bar under it. It is the same in every app.
  return (
    <svg className="vb-logo" width={size} height={size} viewBox="0 0 32 32" role="img" aria-label="Veilbooks" shapeRendering="crispEdges">
      <rect width="32" height="32" fill="#ff5a00" />
      <polygon points="5,5 12,5 16,16 20,5 27,5 19.5,23 12.5,23" fill="#fff" />
      <rect x="8" y="26" width="16" height="3" fill="#fff" />
    </svg>
  );
}

/* /* ----------------------------------------------------------------- icons */

export type IconName = "lock" | "eye-off" | "key" | "shield" | "layers" | "check" | "clock" | "users" | "coins" | "file" | "link" | "scale" | "bolt" | "search" | "bot" | "chart" | "wallet" | "copy";

const PATHS: Record<IconName, ReactNode> = {
  lock: (<><rect x="5" y="11" width="14" height="9" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /><path d="M12 15v2" /></>),
  "eye-off": (<><path d="M3 3l18 18" /><path d="M10.6 6.1A9.7 9.7 0 0 1 12 6c5 0 8.5 4 9.5 6a14 14 0 0 1-2.6 3.3M6.4 7.5C4.5 8.9 3.2 10.7 2.5 12c1 2 4.5 6 9.5 6 1.6 0 3-.4 4.2-1" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>),
  key: (<><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></>),
  shield: (<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></>),
  layers: (<><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 12.5l9 5 9-5M3 17l9 5 9-5" /></>),
  check: (<><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5-6" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  users: (<><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17" cy="9" r="2.5" /><path d="M17 14.5c2.5 0 4.5 2 4.5 4.5" /></>),
  coins: (<><ellipse cx="12" cy="6" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></>),
  file: (<><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>),
  link: (<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>),
  scale: (<><path d="M12 4v16M6 20h12M5 7h14" /><path d="M5 7l-3 7a3.5 3.5 0 0 0 6 0L5 7zM19 7l-3 7a3.5 3.5 0 0 0 6 0l-3-7z" /></>),
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  search: (<><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>),
  bot: (<><rect x="4" y="8" width="16" height="11" /><path d="M12 8V4M9 13h.01M15 13h.01M9 16.5h6" /></>),
  wallet: (<><rect x="3" y="6" width="18" height="14" /><path d="M3 10h18M15 15h3" /><path d="M6 6l10-3v3" /></>),
  copy: (<><rect x="8" y="8" width="12" height="12" /><path d="M4 16V4h12" /></>),
  chart: (<><path d="M4 20V4" /><path d="M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></>),
};

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {PATHS[name]}
    </svg>
  );
}

/* ------------------------------------------------------------ hero art */

/** A small animated illustration of what each product does, drawn in SVG. */
export function Art({ kind }: { kind: Kind }) {
  const line = "var(--line)";
  const d = (n: number) => ({ animationDelay: `${n}s` });
  return (
    <div className="vb-art-wrap">
      <svg className="vb-art" viewBox="0 0 460 340" role="img" aria-label={`${kind} illustration`}>
        <rect x="0.5" y="0.5" width="459" height="339" fill="var(--panel)" stroke="var(--ink)" />
        <rect x="1" y="1" width="458" height="40" fill="var(--soft)" />
        <line x1="0" x2="460" y1="41" y2="41" stroke={line} />
        <rect x="21" y="16" width="10" height="10" fill="#ff5a00" /><rect x="39" y="16" width="10" height="10" fill={line} /><rect x="57" y="16" width="10" height="10" fill={line} />
        {kind === "desk" && (
          <g>
            <text x="82" y="26" fontSize="12" fill="var(--mute)" fontFamily="var(--mono)">payroll-nov.csv</text>
            {[
              ["A", "Ann", "2,000,000", "7c1e…a09f"],
              ["B", "Bob", "3,500,000", "e4b2…51d8"],
              ["C", "Chen", "1,250,000", "09fa…c3e7"],
              ["D", "Dara", "4,000,000", "b81d…6e20"],
            ].map(([ini, name, amt, ct], i) => (
              <g key={name} transform={`translate(28 ${58 + i * 52})`}>
                <rect width="404" height="42" fill="var(--bg)" stroke={line} />
                <g className="ph-plain" style={d(i * 0.25)}>
                  <rect x="9" y="9" width="24" height="24" fill="var(--accent-soft)" />
                  <text x="21" y="26" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ff5a00">{ini}</text>
                  <text x="46" y="26" fontSize="15" fontWeight="600" fill="var(--ink)">{name}</text>
                  <text x="392" y="26" textAnchor="end" fontSize="14" fill="var(--ink)" fontFamily="var(--mono)">{amt} uqor</text>
                </g>
                <g className="ph-sealed" style={d(i * 0.25)}>
                  <rect x="9" y="9" width="24" height="24" fill="var(--ink)" />
                  <rect x="16" y="20" width="10" height="8" fill="var(--bg)" /><path d="M18 20v-3a3 3 0 0 1 6 0v3" stroke="var(--bg)" strokeWidth="1.8" fill="none" />
                  <text x="46" y="26" fontSize="14" fill="var(--mute)" fontFamily="var(--mono)">{ct}</text>
                  <rect x="318" y="10" width="76" height="22" fill="var(--accent-strong)" />
                  <text x="356" y="25.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" letterSpacing="1.5">SEALED</text>
                </g>
              </g>
            ))}
            <rect className="scan2" x="28" y="56" width="404" height="3" fill="#ff5a00" />
            <rect x="28" y="270" width="404" height="50" fill="var(--soft)" stroke={line} />
            <text className="cap cap1" x="44" y="300" fontSize="14" fontWeight="600" fill="var(--ink)">Your payroll, in plain text</text>
            <text className="cap cap2" x="44" y="300" fontSize="14" fontWeight="600" fill="var(--accent-strong)">Sealing each line to its owner…</text>
            <text className="cap cap3" x="44" y="300" fontSize="14" fontWeight="600" fill="var(--ink)">On chain: 9f2c…e41a. A hash, nothing else.</text>
          </g>
        )}
        {kind === "steward" && (
          <g>
            <g transform="translate(120 190)">
              <path d="M-80 0A80 80 0 0 1 80 0" fill="none" stroke={line} strokeWidth="18" />
              <path className="draw" pathLength="100" d="M-80 0A80 80 0 0 1 36 -71" fill="none" stroke="#ff5a00" strokeWidth="18" />
              <g className="needle"><path d="M0 -62L0 -98" stroke="var(--ink)" strokeWidth="3" /></g>
              <rect x="-7" y="-7" width="14" height="14" fill="var(--ink)" />
              <text y="40" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--ink)">6.7 / 8</text>
              <text y="60" textAnchor="middle" fontSize="12" fill="var(--mute)">QOR paid today</text>
            </g>
            {[["inv-001", "Paid", "var(--ok)"], ["inv-003", "Ask owner", "var(--warn)"], ["inv-005", "Rejected", "var(--bad)"]].map(([id, label, c], i) => (
              <g key={id} transform={`translate(248 ${70 + i * 54})`}><g className="rise" style={d(0.5 + i * 0.35)}>
                <rect width="184" height="42" fill="var(--bg)" stroke={line} />
                <rect x="14" y="15" width="12" height="12" fill={c} />
                <text x="40" y="26" fontSize="13" fontWeight="600" fill="var(--ink)">{id}</text>
                <text x="170" y="26" textAnchor="end" fontSize="12" fontWeight="700" fill={c}>{label}</text>
              </g></g>
            ))}
            <g className="rise" style={d(1.7)}>
              <rect x="28" y="262" width="404" height="50" fill="var(--bg)" stroke={line} />
              <rect x="44" y="279" width="14" height="16" fill="none" stroke="#ff5a00" strokeWidth="2" /><path d="M48 279v-4a3 3 0 0 1 6 0v4" stroke="#ff5a00" strokeWidth="2" fill="none" />
              <text x="70" y="291" fontSize="13" fill="var(--ink)">Limits signed with ML-DSA-87</text>
              <text x="416" y="291" textAnchor="end" fontSize="12" fontWeight="700" fill="var(--ok)">verified</text>
            </g>
          </g>
        )}
        {kind === "rail" && (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${28 + i * 104} 78)`}><g className="rise" style={d(0.15 + i * 0.3)}>
                <rect width="88" height="86" fill="var(--bg)" stroke={i === 3 ? "#ff5a00" : line} strokeWidth={i === 3 ? 2 : 1} />
                <text x="44" y="26" textAnchor="middle" fontSize="11" fill="var(--mute)">batch</text>
                <text x="44" y="50" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--ink)">{i}</text>
                <rect x="14" y="62" width="60" height="14" fill={i === 3 ? "var(--accent-soft)" : "var(--ok-soft)"} />
                <text x="44" y="72.5" textAnchor="middle" fontSize="9" fontWeight="700" fill={i === 3 ? "var(--accent-strong)" : "var(--ok)"}>{i === 3 ? "WINDOW" : "FINAL"}</text>
                {i < 3 && <path className="draw" pathLength="100" style={d(0.5 + i * 0.3)} d="M88 43h16" stroke="#ff5a00" strokeWidth="2.5" />}
              </g></g>
            ))}
            <rect className="pulse-box" x="340" y="78" width="88" height="86" fill="none" stroke="#ff5a00" strokeWidth="2" />
            <g className="rise" style={d(1.4)}>
              <rect x="28" y="196" width="404" height="116" fill="var(--bg)" stroke={line} />
              <text x="46" y="224" fontSize="12" fontWeight="700" fill="var(--mute)" letterSpacing="1.5">WATCHTOWER</text>
              {["Edited amount", "Wrong state root", "Skipped parent", "Replayed batch"].map((tx, i) => (
                <g key={tx} transform={`translate(${46 + (i % 2) * 192} ${242 + Math.floor(i / 2) * 32})`}><g className="pop" style={d(1.7 + i * 0.25)}>
                  <rect width="16" height="16" fill="var(--ok-soft)" /><path d="M4.5 8.2l2.4 2.4 4.4-5" stroke="var(--ok)" strokeWidth="1.8" fill="none" />
                  <text x="24" y="12" fontSize="12.5" fill="var(--ink)">{tx}</text>
                </g></g>
              ))}
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}

/* --------------------------------------------------------------- navbar */

export interface NavItem {
  label: string;
  href: string;
}

export function Navbar({ name, items, cta }: { kind: Kind; name: string; items: NavItem[]; cta?: { label: string; href: string } }) {
  return (
    <header className="vb-nav">
      <div className="vb-wrap">
        <a className="vb-brand" href="/">
          <Logo />
          <b>{name}</b>
        </a>
        <nav className="vb-tabs">
          {items.map((i) => <a key={i.label} href={i.href}>{i.label}</a>)}
          {cta && <a className="vb-cta" href={cta.href}>{cta.label}</a>}
        </nav>
      </div>
    </header>
  );
}

/* ----------------------------------------------------------------- hero */

export interface Stat { value: string; label: string }

export function Hero({ kind, kicker, title, accent, lead, points, stats, primary, secondary }: { kind: Kind; kicker: string; title: string; accent: string; lead: string; points: string[]; stats: Stat[]; primary: { label: string; href: string }; secondary: { label: string; href: string } }) {
  return (
    <div className="vb-hero" id="top">
      <div className="vb-hero-grid">
        <div>
          <p className="vb-kicker">{kicker}</p>
          <h1>{title} <em>{accent}</em></h1>
          <p className="lead">{lead}</p>
          <ul className="vb-points">
            {points.map((p) => <li key={p}><Icon name="check" size={20} />{p}</li>)}
          </ul>
          <div className="vb-actions">
            <a className="btn" href={primary.href}>{primary.label}</a>
            <a className="btn ghost" href={secondary.href}>{secondary.label}</a>
          </div>
        </div>
        <Art kind={kind} />
      </div>
      <div className="vb-stats">
        {stats.map((s) => (
          <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
        ))}
      </div>
    </div>
  );
}

export function SectionHead({ id, eyebrow, title, text }: { id?: string; eyebrow: string; title: string; text?: string }) {
  return (
    <div className="vb-sechead" id={id}>
      <p className="vb-kicker">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Features({ items }: { items: { icon: IconName; title: string; text: string }[] }) {
  return (
    <div className="vb-features">
      {items.map((f) => (
        <div className="vb-feature" key={f.title}>
          <span className="ico"><Icon name={f.icon} /></span>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </div>
      ))}
    </div>
  );
}

/** Two columns: why it matters on the left, the technical facts on the right. */
export function Split({ points, spec }: { points: { title: string; text: string }[]; spec: [string, string][] }) {
  return (
    <div className="vb-split">
      <div className="why">
        {points.map((p) => (
          <div key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>
        ))}
      </div>
      <table className="spec">
        <tbody>{spec.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export function Cta({ title, text, label, href }: { title: string; text: string; label: string; href: string }) {
  return (
    <div className="vb-cta-band">
      <div><h2>{title}</h2><p>{text}</p></div>
      <a className="btn" href={href}>{label}</a>
    </div>
  );
}

/** Four connected stages with an animated hand-off between them. */
export function Flow({ nodes }: { nodes: { icon: IconName; title: string; text: string }[] }) {
  return (
    <div className="vb-flow">
      {nodes.map((n, i) => (
        <div className="node" key={n.title}>
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          <span className="ico"><Icon name={n.icon} size={30} /></span>
          <h3>{n.title}</h3>
          <p>{n.text}</p>
          {i < nodes.length - 1 && <span className="link" aria-hidden><i /></span>}
        </div>
      ))}
    </div>
  );
}

export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="vb-steps">
      {steps.map((s, i) => (
        <li className="vb-step" key={s.title}>
          <i>{i + 1}</i>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------ dashboard */

export type Tone = "ok" | "warn" | "bad" | "accent" | "mute";

export function Kpi({ label, value, sub, tone = "accent", icon }: { label: string; value: ReactNode; sub?: string; tone?: Tone; icon?: IconName }) {
  return (
    <div className={`vb-kpi k-${tone}`}>
      <div className="top"><span>{label}</span>{icon && <em><Icon name={icon} size={18} /></em>}</div>
      <b>{value}</b>
      {sub && <small>{sub}</small>}
    </div>
  );
}

export function Card({ title, sub, children, wide }: { title: string; sub?: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={`vb-card${wide ? " wide" : ""}`}>
      <div className="head"><h3>{title}</h3>{sub && <span>{sub}</span>}</div>
      {children}
    </div>
  );
}

/** Vertical bars. Each bar can take its own tone. */
export function BarChart({ data, unit = "", height = 190 }: { data: { label: string; value: number; tone?: Tone }[]; unit?: string; height?: number }) {
  const w = 460, pad = { l: 8, r: 8, t: 22, b: 30 };
  const max = Math.max(1, ...data.map((d) => d.value));
  const bw = (w - pad.l - pad.r) / Math.max(1, data.length);
  const ih = height - pad.t - pad.b;
  return (
    <svg className="vb-chart" viewBox={`0 0 ${w} ${height}`} role="img" aria-label="Bar chart">
      {[0.25, 0.5, 0.75, 1].map((t) => <line key={t} x1={pad.l} x2={w - pad.r} y1={pad.t + ih * (1 - t)} y2={pad.t + ih * (1 - t)} className="grid" />)}
      <line x1={pad.l} x2={w - pad.r} y1={pad.t + ih} y2={pad.t + ih} className="axis" />
      {data.map((d, i) => {
        const h = (d.value / max) * ih;
        const x = pad.l + i * bw + bw * 0.18;
        const cw = bw * 0.64;
        return (
          <g key={d.label + i} className={`bar tone-${d.tone ?? "accent"}`}>
            <rect x={x} y={pad.t + ih - h} width={cw} height={Math.max(h, 2)} />
            <text x={x + cw / 2} y={pad.t + ih - h - 6} textAnchor="middle" className="val">{d.value.toLocaleString()}{unit}</text>
            <text x={x + cw / 2} y={height - 10} textAnchor="middle" className="lab">{d.label.length > 9 ? d.label.slice(0, 8) + "…" : d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Ring with a legend. */
export function Donut({ parts, center, caption }: { parts: { label: string; value: number; tone: Tone }[]; center: string; caption: string }) {
  const total = parts.reduce((t, p) => t + p.value, 0) || 1;
  const r = 52, c = 2 * Math.PI * r;
  let off = 0;
  return (
    <div className="vb-donut">
      <svg viewBox="0 0 140 140" role="img" aria-label="Breakdown">
        <circle cx="70" cy="70" r={r} className="track" />
        {parts.filter((p) => p.value > 0).map((p) => {
          const len = (p.value / total) * c;
          const el = <circle key={p.label} cx="70" cy="70" r={r} className={`seg tone-${p.tone}`} strokeDasharray={`${Math.max(len - 3, 0.1)} ${c - Math.max(len - 3, 0.1)}`} strokeDashoffset={-off} transform="rotate(-90 70 70)" />;
          off += len;
          return el;
        })}
        <text x="70" y="68" textAnchor="middle" className="big">{center}</text>
        <text x="70" y="86" textAnchor="middle" className="cap">{caption}</text>
      </svg>
      <ul>
        {parts.map((p) => <li key={p.label}><i className={`dot tone-${p.tone}`} />{p.label}<b>{p.value}</b></li>)}
      </ul>
    </div>
  );
}

/** A progress ring, for "used of limit". */
export function Ring({ value, max, label, sub, tone = "accent" }: { value: number; max: number; label: string; sub: string; tone?: Tone }) {
  const r = 52, c = 2 * Math.PI * r;
  const f = Math.min(1, max > 0 ? value / max : 0);
  return (
    <div className="vb-ring">
      <svg viewBox="0 0 140 140" role="img" aria-label={`${label} ${sub}`}>
        <circle cx="70" cy="70" r={r} className="track" />
        <circle cx="70" cy="70" r={r} className={`seg tone-${tone}`} strokeDasharray={`${f * c} ${c}`} transform="rotate(-90 70 70)" />
        <text x="70" y="68" textAnchor="middle" className="big">{label}</text>
        <text x="70" y="86" textAnchor="middle" className="cap">{sub}</text>
      </svg>
    </div>
  );
}

/** Horizontal bars with a label and a value, for things like spend per supplier. */
export function HBars({ rows, limit, unit = "" }: { rows: { label: string; value: number; tone?: Tone }[]; limit?: number; unit?: string }) {
  const max = Math.max(limit ?? 0, ...rows.map((r) => r.value), 1);
  return (
    <div className="vb-hbars">
      {rows.map((r) => (
        <div key={r.label} className="row">
          <span className="name">{r.label}</span>
          <div className="track">
            <div className={`fill tone-${r.tone ?? "accent"}`} style={{ width: `${(r.value / max) * 100}%` }} />
            {limit !== undefined && <i style={{ left: `${(limit / max) * 100}%` }} title="limit" />}
          </div>
          <b>{r.value.toLocaleString()}{unit}</b>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------- app shell (/app) */

export interface SideItem { label: string; href: string; icon: IconName }

/** A small square pattern made from the address, so the connected account is recognisable at a glance. */
function Identicon({ seed, size = 40 }: { seed: string; size?: number }) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const cells: boolean[] = [];
  for (let i = 0; i < 15; i++) { h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; cells.push((h & 4) === 0); }
  return (
    <svg width={size} height={size} viewBox="0 0 5 5" shapeRendering="crispEdges" aria-hidden className="vb-ident">
      <rect width="5" height="5" fill="var(--accent-soft)" />
      {cells.map((on, i) => {
        const y = Math.floor(i / 3), x = i % 3;
        return on ? <g key={i} fill="#ff5a00"><rect x={x} y={y} width="1" height="1" />{x < 2 && <rect x={4 - x} y={y} width="1" height="1" />}</g> : null;
      })}
    </svg>
  );
}

function WalletCard() {
  const w = useWallet();
  const [copied, setCopied] = useState(false);
  const [typed, setTyped] = useState("");
  const copy = async () => {
    if (!w.address) return;
    try { await navigator.clipboard.writeText(w.address); setCopied(true); setTimeout(() => setCopied(false), 1400); } catch { /* clipboard can be blocked */ }
  };
  return (
    <div className="vb-wallet">
      {w.address ? (
        <>
          <div className="who">
            <Identicon seed={w.address} />
            <div>
              <b title={w.address}>{shortAddress(w.address)}</b>
              <span className={w.viewOnly ? "view" : "on"}>{w.viewOnly ? "Viewing, read-only" : "Connected"}</span>
            </div>
          </div>
          <div className="bal"><span>Balance</span><b>{w.balance ?? "…"}</b></div>
          <div className="net"><i />qorechain-diana testnet</div>
          <div className="acts">
            <button className="ghost" onClick={copy}><Icon name="copy" size={15} />{copied ? "Copied" : "Copy"}</button>
            <button className="ghost" onClick={w.disconnect}>{w.viewOnly ? "Clear" : "Disconnect"}</button>
          </div>
        </>
      ) : (
        <>
          <div className="who">
            <span className="empty"><Icon name="wallet" size={20} /></span>
            <div><b>Wallet</b><span>Not connected</span></div>
          </div>
          <button onClick={w.connect} disabled={w.busy}>{w.busy ? "Connecting…" : "Connect wallet"}</button>
          <form className="watch" onSubmit={(e) => { e.preventDefault(); w.watch(typed); }}>
            <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="or paste a qor1 address" aria-label="qor1 address to view" spellCheck={false} />
            <button type="submit" className="ghost">View</button>
          </form>
          <p className="hint">{w.error || (w.installed ? "Connect QoreX to see your balance. Nothing is signed." : "QoreX not detected in this browser. Paste an address to view its balance, read-only.")}</p>
        </>
      )}
    </div>
  );
}

/** On the landing page this renders its children as they are. On /app it adds the sidebar. */
export function Shell({ isApp, name, items, resources, children }: { isApp: boolean; name: string; items: SideItem[]; resources: [string, string][]; children: ReactNode }) {
  const here = typeof window !== "undefined" ? window.location.pathname.replace(/\/$/, "") : "";
  const byRoute = items.some((i) => i.href.startsWith("/"));
  const [active, setActive] = useState(byRoute ? (items.find((i) => i.href === here)?.href ?? items[0]?.href ?? "") : (items[0]?.href ?? ""));
  useEffect(() => {
    if (!isApp || byRoute) return;
    const ids = items.map((i) => i.href.replace("#", ""));
    const onScroll = () => {
      let cur = items[0]?.href ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) cur = "#" + id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isApp, items, byRoute]);
  if (!isApp) return <>{children}</>;
  return (
    <div className="vb-shell">
      <aside className="vb-side">
        <a className="vb-brand" href="/"><Logo /><b>{name}</b></a>
        <nav>
          <h4>Workspace</h4>
          {items.map((i) => (
            <a key={i.href} href={i.href} className={active === i.href ? "on" : ""}><Icon name={i.icon} size={18} />{i.label}</a>
          ))}
          <h4>Resources</h4>
          {resources.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer"><Icon name="file" size={18} />{label}</a>)}
        </nav>
        <WalletCard />
      </aside>
      <div className="vb-shell-main">
        {children}
        <p className="vb-shell-legal">Testnet demo on QoreChain (qorechain-diana). All keys and funds are test-only. Apache-2.0.</p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- footer */

const SUITE: [string, string][] = [
  ["Veilbooks Rail", "https://github.com/ayushsingh82/veilbooks-rail"],
  ["Veilbooks Desk", "https://github.com/ayushsingh82/veilbooks-desk"],
  ["Veilbooks Steward", "https://github.com/ayushsingh82/veilbooks-steward"],
  ["Veilbooks Core", "https://github.com/ayushsingh82/veilbooks-core"],
];

export function Footer({ name, blurb, links }: { kind: Kind; name: string; blurb: string; links: { title: string; items: [string, string][] }[] }) {
  return (
    <footer className="vb-foot">
      <div className="vb-wrap">
        <div className="col">
          <a className="vb-brand" href="/" style={{ padding: 0 }}><Logo /><b>{name}</b></a>
          <p>{blurb}</p>
        </div>
        {links.map((c) => (
          <div className="col" key={c.title}>
            <h4>{c.title}</h4>
            {c.items.map(([label, href]) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{label}</a>)}
          </div>
        ))}
        <div className="col">
          <h4>The suite</h4>
          {SUITE.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>)}
        </div>
      </div>
      <div className="vb-wrap vb-legal">Testnet demo on QoreChain (qorechain-diana). All keys and funds are test-only. Apache-2.0.</div>
    </footer>
  );
}
