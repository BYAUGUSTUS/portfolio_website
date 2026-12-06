"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { Search, Star, ArrowUpRight } from "lucide-react";
import { sound } from "@/lib/soundEngine";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface RepoItem {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  html_url: string;
}

const GITHUB_USERNAME = "byaugustus";
const CACHE_KEY = `gh_activity_2d_iso_${GITHUB_USERNAME}_v1`;
const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hour

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#233391",
  JavaScript: "#DE9E48",
  Python: "#247034",
  "C++": "#B82929",
  C: "#3d3b37",
  Shell: "#2D6C82",
  Java: "#bd421e",
  Rust: "#967ba8",
};

// 3-Tone Architectural Shading (Top, Front, Side) per Contribution Level
const LEVEL_SHADES: Record<
  0 | 1 | 2 | 3 | 4,
  { top: string; front: string; side: string; stroke: string }
> = {
  0: {
    top: "#dcd7cc",
    front: "#c8c2b6",
    side: "#b5afa3",
    stroke: "rgba(17, 17, 17, 0.22)",
  },
  1: {
    top: "#4e92ab",
    front: "#2D6C82",
    side: "#1f5061",
    stroke: "#111111",
  },
  2: {
    top: "#3b914d",
    front: "#247034",
    side: "#184f23",
    stroke: "#111111",
  },
  3: {
    top: "#3b4fc4",
    front: "#233391",
    side: "#162163",
    stroke: "#111111",
  },
  4: {
    top: "#ebb363",
    front: "#DE9E48",
    side: "#bf8230",
    stroke: "#111111",
  },
};

const HOVER_SHADES = {
  top: "#ffffff",
  front: "#f4efe6",
  side: "#ded8cc",
  stroke: "#111111",
};

function formatRelativeTime(isoDate: string): string {
  const diffDays = Math.floor(
    (Date.now() - new Date(isoDate).getTime()) / (1000 * 60 * 60 * 24)
  );
  if (diffDays < 1) return "today";
  if (diffDays === 1) return "1 day ago";
  if (diffDays < 30) return `${diffDays} days ago`;
  const months = Math.floor(diffDays / 30);
  if (months === 1) return "last month";
  if (months < 12) return `${months} months ago`;
  const years = Math.floor(months / 12);
  return years === 1 ? "last year" : `${years} years ago`;
}

// ============================================================================
// ZERO-GPU 2D SVG OBLIQUE ISOMETRIC SKYLINE
// ============================================================================
const IsometricSvgSkyline = React.memo(function IsometricSvgSkyline({
  contributions,
  maxCount,
}: {
  contributions: ContributionDay[];
  maxCount: number;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const originX = 56;
  const originY = 132;
  const colStep = 14;
  const rowDx = -7.5;
  const rowDy = 6.2;
  const tileW = 11.4;
  const tileDx = -6.0;
  const tileDy = 5.0;

  const { activePrisms, zeroFloorPath, zeroEdgePath, monthMarkers } =
    useMemo(() => {
      if (!contributions.length) {
        return {
          activePrisms: [],
          zeroFloorPath: "",
          zeroEdgePath: "",
          monthMarkers: [],
        };
      }

      const numWeeks = Math.ceil(contributions.length / 7);
      const active: Array<{
        idx: number;
        bx: number;
        by: number;
        baseHeight: number;
        day: ContributionDay;
      }> = [];

      const floorTopCmds: string[] = [];
      const floorEdgeCmds: string[] = [];
      const markers: Array<{ label: string; x: number }> = [];
      let lastMonth = -1;

      for (let w = 0; w < numWeeks; w++) {
        const firstDay = contributions[w * 7];
        if (firstDay) {
          const dObj = new Date(firstDay.date);
          const m = dObj.getMonth();
          if (m !== lastMonth) {
            const frontX = originX + w * colStep + 6 * rowDx + tileDx;
            markers.push({
              label: dObj.toLocaleDateString("en-US", { month: "short" }),
              x: frontX,
            });
            lastMonth = m;
          }
        }
      }

      for (let d = 0; d < 7; d++) {
        for (let w = 0; w < numWeeks; w++) {
          const idx = w * 7 + d;
          const day = contributions[idx];
          if (!day) continue;

          const bx = originX + w * colStep + d * rowDx;
          const by = originY + d * rowDy;

          if (day.count === 0) {
            const h = 2.4;
            const bBRx = bx + tileW;
            const bFRx = bx + tileW + tileDx;
            const bFRy = by + tileDy;
            const bFLx = bx + tileDx;
            const bFLy = by + tileDy;

            const tBLy = by - h;
            const tBRy = by - h;
            const tFRy = bFRy - h;
            const tFLy = bFLy - h;

            floorTopCmds.push(
              `M${bx},${tBLy}L${bBRx},${tBRy}L${bFRx},${tFRy}L${bFLx},${tFLy}Z`
            );
            floorEdgeCmds.push(
              `M${bFLx},${tFLy}L${bFRx},${tFRy}L${bFRx},${bFRy}L${bFLx},${bFLy}Z`
            );
          } else {
            const baseHeight =
              8 + (day.count / Math.max(1, maxCount)) * 84;
            active.push({ idx, bx, by, baseHeight, day });
          }
        }
      }

      return {
        activePrisms: active,
        zeroFloorPath: floorTopCmds.join(""),
        zeroEdgePath: floorEdgeCmds.join(""),
        monthMarkers: markers.slice(-12),
      };
    }, [contributions, maxCount]);

  if (!contributions.length) {
    return (
      <div className="w-full h-[210px] sm:h-[260px] flex items-center justify-center font-mono text-xs text-black/60">
        Loading contribution skyline...
      </div>
    );
  }

  const activeItem =
    hoveredIdx !== null
      ? activePrisms.find((p) => p.idx === hoveredIdx) || null
      : null;

  const tooltipData = activeItem
    ? (() => {
        const h = activeItem.baseHeight + 6;
        const cx = activeItem.bx + tileW / 2 + tileDx / 2;
        const topY = activeItem.by + tileDy / 2 - h;
        const boxY = Math.max(4, topY - 34);
        const dateLabel = new Date(activeItem.day.date).toLocaleDateString(
          "en-GB",
          { day: "numeric", month: "short" }
        );
        const text = `${activeItem.day.count} on ${dateLabel}`;
        const boxW = Math.max(76, text.length * 6.6 + 16);
        const boxX = Math.min(806 - boxW - 4, Math.max(4, cx - boxW / 2));

        return { cx, topY, boxX, boxY, boxW, text };
      })()
    : null;

  return (
    <svg
      viewBox="0 0 806 186"
      className="w-full h-auto block overflow-visible"
      role="img"
      aria-label="3D Isometric GitHub Contribution Graph"
      onMouseLeave={() => setHoveredIdx(null)}
    >
      {/* Batched Level-0 Floor Grid (2 Path Nodes Total Instead of ~600 Polygons) */}
      {zeroEdgePath && (
        <path
          d={zeroEdgePath}
          fill="#c4beb2"
          stroke="rgba(17,17,17,0.2)"
          strokeWidth="0.4"
        />
      )}
      {zeroFloorPath && (
        <path
          d={zeroFloorPath}
          fill="#dcd7cc"
          stroke="rgba(17,17,17,0.2)"
          strokeWidth="0.4"
        />
      )}

      {/* Active Contribution Prisms */}
      {activePrisms.map((item) => {
        const isHovered = hoveredIdx === item.idx;
        const h = isHovered ? item.baseHeight + 6 : item.baseHeight;
        const shades = isHovered ? HOVER_SHADES : LEVEL_SHADES[item.day.level];

        const { bx, by } = item;
        const bBRx = bx + tileW;
        const bFRx = bx + tileW + tileDx;
        const bFRy = by + tileDy;
        const bFLx = bx + tileDx;
        const bFLy = by + tileDy;

        const tBLy = by - h;
        const tBRy = by - h;
        const tFRy = bFRy - h;
        const tFLy = bFLy - h;

        return (
          <g
            key={item.idx}
            className="cursor-pointer"
            onMouseEnter={() => {
              if (hoveredIdx !== item.idx) {
                sound.play("hover-tick");
                setHoveredIdx(item.idx);
              }
            }}
            onClick={() => {
              sound.play("hover-tick");
              setHoveredIdx(item.idx);
            }}
          >
            <polygon
              points={`${bFLx},${tFLy} ${bFRx},${tFRy} ${bFRx},${bFRy} ${bFLx},${bFLy}`}
              fill={shades.front}
              stroke={shades.stroke}
              strokeWidth="0.65"
              strokeLinejoin="round"
            />
            <polygon
              points={`${bFRx},${tFRy} ${bBRx},${tBRy} ${bBRx},${by} ${bFRx},${bFRy}`}
              fill={shades.side}
              stroke={shades.stroke}
              strokeWidth="0.65"
              strokeLinejoin="round"
            />
            <polygon
              points={`${bx},${tBLy} ${bBRx},${tBRy} ${bFRx},${tFRy} ${bFLx},${tFLy}`}
              fill={shades.top}
              stroke={shades.stroke}
              strokeWidth="0.65"
              strokeLinejoin="round"
            />
          </g>
        );
      })}

      {/* Month Labels */}
      {monthMarkers.map((m, idx) => (
        <text
          key={idx}
          x={m.x}
          y={185}
          fill="#111111"
          fillOpacity={0.72}
          fontSize="9.5"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontWeight="600"
        >
          {m.label}
        </text>
      ))}

      {/* Tooltip */}
      {tooltipData && (
        <g className="pointer-events-none">
          <line
            x1={tooltipData.cx}
            y1={tooltipData.topY}
            x2={tooltipData.cx}
            y2={tooltipData.boxY + 20}
            stroke="#111111"
            strokeWidth="1.25"
          />
          <rect
            x={tooltipData.boxX + 2.5}
            y={tooltipData.boxY + 2.5}
            width={tooltipData.boxW}
            height={20}
            fill="#DE9E48"
          />
          <rect
            x={tooltipData.boxX}
            y={tooltipData.boxY}
            width={tooltipData.boxW}
            height={20}
            fill="#111111"
            stroke="#111111"
            strokeWidth="1"
          />
          <text
            x={tooltipData.boxX + tooltipData.boxW / 2}
            y={tooltipData.boxY + 13.5}
            textAnchor="middle"
            fill="#eae6de"
            fontSize="9.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fontWeight="700"
          >
            {tooltipData.text}
          </text>
        </g>
      )}
    </svg>
  );
});

// ============================================================================
// MAIN GITHUB ACTIVITY SECTION
// ============================================================================
export default function GitHubActivity() {
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [repos, setRepos] = useState<RepoItem[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function loadGitHubData() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw);
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
            setContributions(parsed.contributions || []);
            setRepos(parsed.repos || []);
            setLoading(false);
            return;
          }
        }

        const [contribRes, reposRes] = await Promise.all([
          fetch(
            `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`
          ),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`
          ),
        ]);

        let nextContribs: ContributionDay[] = [];
        let nextRepos: RepoItem[] = [];

        if (contribRes.ok) {
          const contribJson = await contribRes.json();
          nextContribs = contribJson.contributions || [];
          setContributions(nextContribs);
        }

        if (reposRes.ok) {
          const reposJson: RepoItem[] = await reposRes.json();
          nextRepos = Array.isArray(reposJson) ? reposJson : [];
          setRepos(nextRepos);
        }

        if (nextContribs.length > 0 || nextRepos.length > 0) {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              timestamp: Date.now(),
              contributions: nextContribs,
              repos: nextRepos,
            })
          );
        }
      } catch (err) {
        console.error("GitHub fetch error:", err);
      } finally {
        setLoading(false);
      }
    }

    loadGitHubData();
  }, []);

  useEffect(() => {
    if (contributions.length > 0 && mobileScrollRef.current) {
      mobileScrollRef.current.scrollLeft =
        mobileScrollRef.current.scrollWidth;
    }
  }, [contributions]);

  const stats = useMemo(() => {
    if (!contributions.length) {
      return {
        total: 0,
        activeDays: 0,
        totalDays: 365,
        busiestMonth: "—",
        busiestMonthCount: 0,
        bestDay: "—",
        bestDayCount: 0,
        longestStreak: 0,
        dateRange: "",
      };
    }

    let total = 0;
    let activeDays = 0;
    let bestDayObj = contributions[0];
    let currentStreak = 0;
    let longestStreak = 0;
    const monthTotals: Record<string, number> = {};

    for (const day of contributions) {
      total += day.count;
      if (day.count > 0) {
        activeDays += 1;
        currentStreak += 1;
        if (currentStreak > longestStreak) longestStreak = currentStreak;
      } else {
        currentStreak = 0;
      }

      if (day.count > bestDayObj.count) {
        bestDayObj = day;
      }

      const d = new Date(day.date);
      const monthKey = d.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
      monthTotals[monthKey] = (monthTotals[monthKey] || 0) + day.count;
    }

    let busiestMonth = "—";
    let busiestMonthCount = 0;
    for (const [m, count] of Object.entries(monthTotals)) {
      if (count > busiestMonthCount) {
        busiestMonth = m;
        busiestMonthCount = count;
      }
    }

    const startLabel = new Date(contributions[0].date).toLocaleDateString(
      "en-GB",
      { day: "numeric", month: "short", year: "numeric" }
    );
    const endLabel = new Date(
      contributions[contributions.length - 1].date
    ).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    const bestDayLabel = new Date(bestDayObj.date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });

    return {
      total,
      activeDays,
      totalDays: contributions.length,
      busiestMonth,
      busiestMonthCount,
      bestDay: bestDayLabel,
      bestDayCount: bestDayObj.count,
      longestStreak,
      dateRange: `${startLabel} to ${endLabel}`,
    };
  }, [contributions]);

  const { languageStats, totalStars } = useMemo(() => {
    const counts: Record<string, number> = {};
    let stars = 0;
    let totalWithLang = 0;

    for (const r of repos) {
      stars += r.stargazers_count;
      if (r.language) {
        counts[r.language] = (counts[r.language] || 0) + 1;
        totalWithLang += 1;
      }
    }

    const breakdown = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        pct: totalWithLang > 0 ? Math.round((count / totalWithLang) * 100) : 0,
        color: LANG_COLORS[name] || "#111111",
      }));

    return { languageStats: breakdown, totalStars: stars };
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return repos;
    return repos.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        (r.description && r.description.toLowerCase().includes(q)) ||
        (r.language && r.language.toLowerCase().includes(q))
    );
  }, [repos, query]);

return (
    <section
      id="github"
      className="w-full py-16 sm:py-24 px-4 sm:px-12 select-none scroll-mt-12"
    >
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
        {/* =================================================================
            PART 1: A YEAR, DAY BY DAY
        ================================================================= */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 sm:pb-8">
            <div>
              <span
                style={{ fontFamily: "var(--font-caveat), cursive" }}
                className="text-2xl sm:text-3xl font-bold text-black inline-block -rotate-2 mb-1"
              >
                commit skyline ↘
              </span>

              <div className="relative inline-block px-4 sm:px-6 py-2">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 border-2 border-[#247034] -rotate-[0.6deg] pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 border border-black/45 rotate-[0.5deg] pointer-events-none"
                />
                <h2 className="font-serif font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-black leading-none relative z-10">
                  A year,{" "}
                  <span className="inline-block px-2 bg-[#b9dbc4] border border-black">
                    day by day
                  </span>
                </h2>
              </div>
            </div>

            <div className="px-3.5 py-1.5 rounded-full border-2 border-black bg-[#f7f4ed] font-mono text-xs sm:text-sm text-black shadow-[3px_3px_0px_#000000] rotate-1 w-fit">
              <strong className="font-black">{stats.total}</strong>{" "}
              contributions ·{" "}
              <strong className="font-black">{stats.activeDays}</strong> active
              days
            </div>
          </div>

          <div className="relative w-full border-2 border-black bg-[#f7f4ed] shadow-[4px_4px_0px_#000000] sm:shadow-[7px_7px_0px_#000000]">
            {/* Corner Masking Tape */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3 left-8 w-16 h-5 bg-[#DE9E48]/85 border border-black/30 -rotate-6 z-20 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3 right-8 w-16 h-5 bg-[#c3a6d9]/85 border border-black/30 rotate-6 z-20 pointer-events-none"
            />

            {/* Top Date Range & Legend */}
            <div className="px-4 sm:px-7 pt-4 sm:pt-5 pb-1 flex flex-wrap items-center justify-between gap-2.5 font-mono text-[11px] sm:text-xs text-black/75">
              <span>{stats.dateRange || "Loading activity..."}</span>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <span>Less</span>
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 border border-black/30 bg-[#d2ccc0]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 border border-black bg-[#2D6C82]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 border border-black bg-[#247034]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 border border-black bg-[#233391]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 border border-black bg-[#DE9E48]" />
                <span>More</span>
              </div>
            </div>

            <div className="md:hidden px-4 pt-1 flex items-center justify-between font-mono text-[10px] text-black/55">
              <span>Tap a bar for count</span>
              <span>← Swipe timeline →</span>
            </div>

            <div
              ref={mobileScrollRef}
              className="w-full overflow-x-auto md:overflow-hidden px-2 sm:px-6 pt-2 pb-3"
            >
              <div className="min-w-[660px] md:min-w-0 w-full">
                <IsometricSvgSkyline
                  contributions={contributions}
                  maxCount={stats.bestDayCount}
                />
              </div>
            </div>

            {/* Bottom 4 Metrics Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-black bg-[#eae6de]">
              <div className="p-3.5 sm:p-5 border-r border-b lg:border-b-0 border-black">
                <div className="font-mono text-[11px] sm:text-xs text-black/65">
                  Busiest month
                </div>
                <div className="font-serif font-black text-base sm:text-xl text-black mt-1">
                  {stats.busiestMonth}{" "}
                  <span className="font-mono text-[11px] sm:text-xs font-normal text-black/70">
                    {stats.busiestMonthCount}
                  </span>
                </div>
              </div>

              <div className="p-3.5 sm:p-5 border-b lg:border-b-0 lg:border-r border-black">
                <div className="font-mono text-[11px] sm:text-xs text-black/65">
                  Best day
                </div>
                <div className="font-serif font-black text-base sm:text-xl text-black mt-1">
                  {stats.bestDay}{" "}
                  <span className="font-mono text-[11px] sm:text-xs font-normal text-black/70">
                    {stats.bestDayCount}
                  </span>
                </div>
              </div>

              <div className="p-3.5 sm:p-5 border-r border-black">
                <div className="font-mono text-[11px] sm:text-xs text-black/65">
                  Longest streak
                </div>
                <div className="font-serif font-black text-base sm:text-xl text-black mt-1">
                  {stats.longestStreak} days
                </div>
              </div>

              <div className="p-3.5 sm:p-5">
                <div className="font-mono text-[11px] sm:text-xs text-black/65">
                  Active days
                </div>
                <div className="font-serif font-black text-base sm:text-xl text-black mt-1">
                  {stats.activeDays}{" "}
                  <span className="font-mono text-[11px] sm:text-xs font-normal text-black/70">
                    of {stats.totalDays}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================
            PART 2: OPEN ON GITHUB
        ================================================================= */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 sm:pb-8">
            <div>
              <span
                style={{ fontFamily: "var(--font-caveat), cursive" }}
                className="text-2xl sm:text-3xl font-bold text-black inline-block -rotate-2 mb-1"
              >
                open source lab ↘
              </span>

              <div className="relative inline-block px-4 sm:px-6 py-2">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 border-2 border-[#B82929] -rotate-[0.6deg] pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 border border-black/45 rotate-[0.5deg] pointer-events-none"
                />
                <h2 className="font-serif font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-black leading-none relative z-10">
                  Open on{" "}
                  <span className="inline-block px-2 bg-[#E4E835] border border-black">
                    GitHub
                  </span>
                </h2>
              </div>
            </div>

            <div className="px-3.5 py-1.5 rounded-full border-2 border-black bg-[#f7f4ed] font-mono text-xs sm:text-sm text-black shadow-[3px_3px_0px_#000000] -rotate-1 w-fit">
              <strong className="font-black">{repos.length}</strong> public
              repos · <strong className="font-black">{totalStars}</strong> stars
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 mb-5 sm:mb-6">
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-black/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  sound.play("key-click");
                  setQuery(e.target.value);
                }}
                placeholder="Filter repositories"
                className="w-full pl-10 pr-4 py-2.5 border-2 border-black bg-[#f7f4ed] font-mono text-xs sm:text-sm text-black placeholder:text-black/50 focus:outline-none focus:bg-white shadow-[3px_3px_0px_#000000]"
              />
            </div>

            {languageStats.length > 0 && (
              <div className="flex-1 max-w-2xl">
                <div className="w-full h-3 border-2 border-black flex overflow-hidden bg-black/10">
                  {languageStats.map((lang) => (
                    <div
                      key={lang.name}
                      style={{
                        width: `${lang.pct}%`,
                        backgroundColor: lang.color,
                      }}
                      title={`${lang.name} ${lang.pct}%`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1 mt-2 font-mono text-[11px] sm:text-xs text-black/80">
                  {languageStats.map((lang) => (
                    <span
                      key={lang.name}
                      className="inline-flex items-center gap-1.5"
                    >
                      <span
                        className="w-2.5 h-2.5 border border-black"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span>
                        {lang.name} {lang.pct}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="w-full border-2 border-black bg-[#f7f4ed] shadow-[4px_4px_0px_#000000] sm:shadow-[7px_7px_0px_#000000] overflow-hidden">
            {/* MOBILE CARD LIST */}
            <div className="md:hidden divide-y divide-black/25">
              {loading ? (
                <div className="py-8 px-4 text-center font-mono text-xs text-black/60">
                  Loading repositories...
                </div>
              ) : filteredRepos.length === 0 ? (
                <div className="py-8 px-4 text-center font-mono text-xs text-black/60">
                  No repositories match &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filteredRepos.map((repo) => (
                  <Link
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.play("key-click")}
                    className="block p-4 hover:bg-[#DE9E48]/20 active:bg-[#DE9E48]/30 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono font-bold text-sm text-black break-all">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-black shrink-0 mt-0.5" />
                    </div>

                    <p className="font-sans text-xs text-black/75 mt-1 line-clamp-2 leading-relaxed">
                      {repo.description || "No description"}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-black/75">
                      <div className="flex items-center gap-3">
                        {repo.language && (
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="w-2 h-2 border border-black"
                              style={{
                                backgroundColor:
                                  LANG_COLORS[repo.language] || "#111111",
                              }}
                            />
                            {repo.language}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          {repo.stargazers_count}
                        </span>
                      </div>
                      <span>{formatRelativeTime(repo.updated_at)}</span>
                    </div>
                  </Link>
                ))
              )}
            </div>

            {/* DESKTOP TABLE */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-black font-mono text-xs uppercase tracking-wider text-black/70 bg-[#eae6de]">
                    <th className="py-3.5 px-5">Repository</th>
                    <th className="py-3.5 px-5">Description</th>
                    <th className="py-3.5 px-5">Language</th>
                    <th className="py-3.5 px-5 text-right">Stars</th>
                    <th className="py-3.5 px-5 text-right">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/20 font-sans text-sm">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-8 px-5 text-center font-mono text-xs text-black/60"
                      >
                        Loading repositories from github.com/{GITHUB_USERNAME}...
                      </td>
                    </tr>
                  ) : filteredRepos.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-8 px-5 text-center font-mono text-xs text-black/60"
                      >
                        No repositories match &ldquo;{query}&rdquo;.
                      </td>
                    </tr>
                  ) : (
                    filteredRepos.map((repo) => (
                      <tr
                        key={repo.id}
                        onMouseEnter={() => sound.play("hover-tick")}
                        className="hover:bg-[#E4E835]/30 transition-colors group"
                      >
                        <td className="py-3.5 px-5 font-mono font-bold text-black">
                          <Link
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => sound.play("key-click")}
                            className="inline-flex items-center gap-1.5 group-hover:underline"
                          >
                            <span>{repo.name}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Link>
                        </td>
                        <td className="py-3.5 px-5 text-black/80 max-w-md truncate">
                          {repo.description || "No description"}
                        </td>
                        <td className="py-3.5 px-5 font-mono text-xs text-black/85">
                          {repo.language ? (
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                className="w-2.5 h-2.5 border border-black"
                                style={{
                                  backgroundColor:
                                    LANG_COLORS[repo.language] || "#111111",
                                }}
                              />
                              {repo.language}
                            </span>
                          ) : (
                            <span className="text-black/45">None</span>
                          )}
                        </td>
                        <td className="py-3.5 px-5 font-mono text-xs text-right text-black">
                          <span className="inline-flex items-center justify-end gap-1">
                            <Star className="w-3 h-3" />
                            {repo.stargazers_count}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 font-mono text-xs text-right text-black/70 whitespace-nowrap">
                          {formatRelativeTime(repo.updated_at)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}