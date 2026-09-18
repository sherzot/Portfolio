"use client";

import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { RESUME_FOLDER_URL } from "@/lib/resume";

function splitMetricLabel(label: string) {
  if (label.length <= 16 || !label.includes(" ")) {
    return [label];
  }

  const words = label.split(" ");
  let splitIndex = 1;
  let smallestDifference = Number.POSITIVE_INFINITY;

  for (let index = 1; index < words.length; index += 1) {
    const firstLine = words.slice(0, index).join(" ");
    const secondLine = words.slice(index).join(" ");
    const difference = Math.abs(firstLine.length - secondLine.length);

    if (difference < smallestDifference) {
      splitIndex = index;
      smallestDifference = difference;
    }
  }

  return [words.slice(0, splitIndex).join(" "), words.slice(splitIndex).join(" ")];
}

type MetricProps = {
  label: string;
  value: string;
  x: number;
  y: number;
};

function Metric({ label, value, x, y }: MetricProps) {
  const labelLines = splitMetricLabel(label);
  const valueY = labelLines.length === 1 ? 34 : 50;

  return (
    <g transform={`translate(${x} ${y})`}>
      <text
        x="0"
        y="0"
        fill="var(--faint)"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        letterSpacing="1"
      >
        {labelLines.map((line, index) => (
          <tspan key={line} x="0" y={index * 15}>
            {line}
          </tspan>
        ))}
      </text>
      <text
        x="0"
        y={valueY}
        fill="var(--ink)"
        textAnchor="middle"
        fontSize="28"
        fontWeight="700"
        letterSpacing="-0.8"
      >
        {value}
      </text>
    </g>
  );
}

function SystemVisual() {
  const { t } = useLang();
  const centerLines = t.hero.visual_center.split("\n");

  return (
    <div
      className="depth-float relative mx-auto aspect-square w-full max-w-[620px] lg:max-w-none"
      aria-hidden="true"
    >
      <div className="orb-glow absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(112,82,255,.28),transparent_66%)] blur-2xl" />
      <svg viewBox="0 0 680 680" className="relative h-full w-full overflow-visible">
        <defs>
          <linearGradient id="system-accent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id="orb-fill" cx="42%" cy="35%">
            <stop offset="0" stopColor="#27325f" />
            <stop offset="0.48" stopColor="#111832" />
            <stop offset="1" stopColor="#070b19" />
          </radialGradient>
          <filter id="orb-shadow"><feDropShadow dx="0" dy="18" stdDeviation="28" floodColor="#6048d9" floodOpacity=".35" /></filter>
        </defs>

        <circle cx="340" cy="340" r="248" fill="url(#orb-fill)" stroke="rgba(145,160,220,.22)" strokeWidth="1" filter="url(#orb-shadow)" />
        <g className="orbit-forward" fill="none" stroke="rgba(127,145,220,.22)" strokeWidth="1">
          <ellipse cx="340" cy="340" rx="242" ry="92" />
          <ellipse cx="340" cy="340" rx="242" ry="92" transform="rotate(60 340 340)" />
          <ellipse cx="340" cy="340" rx="242" ry="92" transform="rotate(120 340 340)" />
        </g>
        <g className="orbit-reverse" fill="none" stroke="rgba(153,119,255,.22)" strokeWidth="1">
          <circle cx="340" cy="340" r="176" strokeDasharray="3 11" />
          <circle cx="340" cy="340" r="216" strokeDasharray="2 16" />
        </g>
        <path
          d="M126 212C218 50 482 50 574 212"
          fill="none"
          stroke="url(#system-accent)"
          strokeWidth="5"
          pathLength="1"
          className="system-line"
        />
        <path
          d="M574 468C482 630 218 630 126 468"
          fill="none"
          stroke="url(#system-accent)"
          strokeWidth="5"
          pathLength="1"
          className="system-line"
        />

        <g fill="var(--canvas)" stroke="var(--accent)">
          <circle cx="340" cy="90" r="10" />
          <circle cx="590" cy="340" r="10" />
          <circle cx="340" cy="590" r="10" />
          <circle cx="90" cy="340" r="10" />
        </g>
        <g fill="var(--accent)">
          <circle cx="340" cy="90" r="4" />
          <circle cx="590" cy="340" r="4" />
          <circle cx="340" cy="590" r="4" />
          <circle cx="90" cy="340" r="4" />
        </g>

        <g className="hidden sm:block" fill="var(--faint)" fontSize="14" fontWeight="700" letterSpacing="2">
          <text x="340" y="58" textAnchor="middle">{t.hero.visual_product}</text>
          <text x="624" y="344" textAnchor="middle" transform="rotate(90 624 344)">{t.hero.visual_cloud}</text>
          <text x="340" y="630" textAnchor="middle">{t.hero.visual_operations}</text>
          <text x="56" y="344" textAnchor="middle" transform="rotate(-90 56 344)">{t.hero.visual_security}</text>
        </g>

        <circle cx="340" cy="340" r="108" fill="rgba(8,12,29,.92)" stroke="rgba(150,166,230,.28)" />
        <g className="sm:hidden">
          <text x="340" y="317" fill="var(--ink)" textAnchor="middle" fontSize="22" fontWeight="600" letterSpacing="2">
            {centerLines[0]}
          </text>
          <text x="340" y="365" fill="var(--ink)" textAnchor="middle" fontSize="36" fontWeight="700" letterSpacing="-0.7">
            {centerLines[1] ?? ""}
          </text>
        </g>
        <g className="hidden sm:block">
          <text x="340" y="322" fill="var(--ink)" textAnchor="middle" fontSize="16" fontWeight="600" letterSpacing="2">
            {centerLines[0]}
          </text>
          <text x="340" y="355" fill="var(--ink)" textAnchor="middle" fontSize="30" fontWeight="700" letterSpacing="-0.7">
            {centerLines[1] ?? ""}
          </text>
          <text
            x="340"
            y="386"
            fill="var(--accent-inverse)"
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            letterSpacing="1.6"
            textLength="160"
            lengthAdjust="spacingAndGlyphs"
          >
            FULL-STACK ENGINEER
          </text>
        </g>

        <g className="hidden sm:block">
          <Metric
            x={220}
            y={170}
            label={t.hero.metric_applications}
            value={t.hero.metric_applications_value}
          />
          <Metric
            x={220}
            y={480}
            label={t.hero.metric_migration}
            value={t.hero.metric_migration_value}
          />
          <Metric
            x={470}
            y={480}
            label={t.hero.metric_uptime}
            value={t.hero.metric_uptime_value}
          />
        </g>
      </svg>
    </div>
  );
}

export function Hero() {
  const { t } = useLang();

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden border-b rule">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="tech-grid absolute inset-0" />
        <div className="absolute -right-48 top-[-10rem] h-[48rem] w-[48rem] rounded-full bg-[radial-gradient(circle,rgba(100,57,225,.2),transparent_65%)] blur-3xl" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-[var(--line)]" />
      </div>

      <div className="hero-layout page-shell relative grid min-h-[100svh] items-start gap-0 pb-8 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-10 lg:pt-24">
        <div className="relative z-10 max-w-[760px] lg:pr-14">
          <p className="hero-reveal eyebrow mb-7 hidden items-center gap-3 sm:flex">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            {t.hero.availability}
          </p>

          <p className="hero-reveal hero-delay-1 mb-3 text-sm font-semibold tracking-[0.08em] text-[var(--accent)] sm:mb-5">
            {t.hero.name}
          </p>
          <h1 className="hero-reveal hero-delay-1 hero-word-gradient max-w-[720px] whitespace-pre-line text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-[clamp(3.2rem,5.2vw,5.2rem)] sm:leading-[1.04] sm:tracking-[-0.06em]">
            {t.hero.title}
          </h1>

          <p className="hero-reveal hero-delay-2 mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:mt-7 sm:text-lg sm:leading-8">
            {t.hero.subtitle}
          </p>

          <div className="hero-reveal hero-delay-3 mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
            <a href="#projects" className="btn-primary">
              {t.hero.cta_projects}
              <ArrowDownRight size={17} />
            </a>
            <a href={RESUME_FOLDER_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <FileText size={16} />
              {t.hero.cta_resume}
              <ArrowUpRight size={15} />
            </a>
          </div>

          <p className="hero-reveal hero-delay-3 mt-6 text-xs font-medium uppercase tracking-[0.16em] text-[var(--faint)] sm:mt-8">
            {t.hero.location}
          </p>
        </div>

        <div className="hero-system-visual hero-reveal hero-delay-2 relative mx-auto -mb-8 mt-3 w-[78vw] max-w-[310px] sm:-mb-12 sm:w-[82%] sm:max-w-[520px] md:w-[72%] lg:-mr-20 lg:mb-0 lg:mt-0 lg:w-[112%] lg:max-w-none">
          <SystemVisual />
        </div>
      </div>
    </section>
  );
}
