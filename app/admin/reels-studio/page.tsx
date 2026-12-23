"use client";

import { useState, useMemo } from "react";
import {
  REEL_REPOSITORIES,
  GOODWIN_REEL_TEMPLATES,
  ReelWorkflow,
  InputSource,
} from "@/data/reels-repos";
import {
  Film,
  Search,
  Copy,
  Check,
  ExternalLink,
  Terminal,
  Sparkles,
  Scissors,
  Wand2,
  Video,
  Star,
} from "lucide-react";

const WORKFLOWS: ("All" | ReelWorkflow)[] = [
  "All",
  "AI Agent & Talking-Head Editors",
  "Long-to-Short Auto-Clippers",
  "Full Pipeline & Script-to-Reel",
];

const INPUT_SOURCES: ("All" | InputSource)[] = [
  "All",
  "Talking-Head Footage",
  "Long Video / Podcast",
  "Text Prompt / Script",
];

export default function AdminReelsStudioPage() {
  const [search, setSearch] = useState("");
  const [workflow, setWorkflow] = useState<"All" | ReelWorkflow>("All");
  const [inputSource, setInputSource] = useState<"All" | InputSource>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTemplateId, setActiveTemplateId] = useState(GOODWIN_REEL_TEMPLATES[0].id);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return REEL_REPOSITORIES.filter((r) => {
      const matchSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.repo.toLowerCase().includes(q) ||
        r.stack.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.bestForGoodwin.toLowerCase().includes(q);
      const matchWorkflow = workflow === "All" || r.workflow === workflow;
      const matchInput = inputSource === "All" || r.inputSource === inputSource;
      return matchSearch && matchWorkflow && matchInput;
    });
  }, [search, workflow, inputSource]);

  const activeTemplate =
    GOODWIN_REEL_TEMPLATES.find((t) => t.id === activeTemplateId) || GOODWIN_REEL_TEMPLATES[0];

  const copyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const bulkCloneCommand = "bash scripts/setup-reels-tools.sh ~/goodwin-reels-tools";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-[#00843D] mb-1">
            <Film size={14} /> Goodwin Social &amp; Video Automation
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-black text-foreground tracking-tight">
            Instagram Reels AI Studio &amp; Open-Source Toolkit
          </h1>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            All 10 open-source Instagram Reels editing, auto-clipping, and script-to-video repositories organized by workflow, paired with ready-to-shoot Goodwin Batteries Reel scripts.
          </p>
        </div>

        {/* One-Click Clone All Command */}
        <div className="bg-[#0B1215] text-white rounded-2xl p-3.5 border border-white/10 flex items-center gap-3 shrink-0">
          <Terminal size={16} className="text-emerald-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Clone All 10 Repos Locally
            </div>
            <code className="text-xs font-mono text-emerald-300 block truncate max-w-[260px] sm:max-w-xs">
              {bulkCloneCommand}
            </code>
          </div>
          <button
            type="button"
            onClick={() => copyText("bulk", bulkCloneCommand)}
            className="px-3 py-1.5 rounded-lg bg-[#00843D] hover:bg-[#00A84F] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors"
          >
            {copiedId === "bulk" ? <Check size={13} /> : <Copy size={13} />}
            {copiedId === "bulk" ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search repo, stack, or feature (e.g. Remotion, MCP, Docker, captions)..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#00843D]"
            />
          </div>

          <select
            value={inputSource}
            onChange={(e) => setInputSource(e.target.value as "All" | InputSource)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#00843D]"
          >
            {INPUT_SOURCES.map((src) => (
              <option key={src} value={src}>
                Input: {src}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          {WORKFLOWS.map((wf) => (
            <button
              key={wf}
              type="button"
              onClick={() => setWorkflow(wf)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                workflow === wf
                  ? "bg-[#0B1215] text-white border-[#0B1215]"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#00843D]"
              }`}
            >
              {wf}
            </button>
          ))}
        </div>
      </div>

      {/* Repository Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((repo) => {
          const fullSetup = repo.quickStart.join(" && ");
          return (
            <div
              key={repo.id}
              className="bg-white border border-slate-200 hover:border-[#00843D] rounded-2xl p-5 flex flex-col justify-between transition-all shadow-2xs hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-[#00843D] border border-emerald-200">
                        {repo.setupType}
                      </span>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {repo.stack}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded inline-flex items-center gap-1">
                        <Star size={10} /> {repo.stars}
                      </span>
                    </div>
                    <h3 className="text-lg font-heading font-black text-slate-900">{repo.name}</h3>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-[#00843D] hover:underline inline-flex items-center gap-1"
                    >
                      {repo.repo} <ExternalLink size={11} />
                    </a>
                  </div>

                  <span className="text-[10px] font-mono text-slate-500 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg shrink-0">
                    {repo.inputSource}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-3">{repo.summary}</p>

                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 mb-4">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#00843D] mb-0.5">
                    Goodwin Use Case
                  </div>
                  <p className="text-xs text-slate-800 leading-snug">{repo.bestForGoodwin}</p>
                </div>
              </div>

              {/* Quick-Start Command Box */}
              <div className="bg-[#0B1215] rounded-xl p-3 flex items-center justify-between gap-2">
                <code className="text-[11px] font-mono text-emerald-300 truncate">{fullSetup}</code>
                <button
                  type="button"
                  onClick={() => copyText(repo.id, fullSetup)}
                  className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-[#00843D] text-white text-[11px] font-bold flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                >
                  {copiedId === repo.id ? <Check size={12} /> : <Copy size={12} />}
                  {copiedId === repo.id ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Goodwin Batteries Ready-to-Render Beat Sheets */}
      <div className="bg-[#0B1215] text-white rounded-3xl p-6 sm:p-8 border border-white/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 mb-1">
              <Sparkles size={13} /> Ready for OpenReels / InstaEdits / Ghost Editor
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-black uppercase">
              Goodwin Batteries Reel Script &amp; Beat-Sheet Templates
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {GOODWIN_REEL_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setActiveTemplateId(tpl.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  activeTemplateId === tpl.id
                    ? "bg-[#00843D] text-white border-[#00A84F]"
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                }`}
              >
                {tpl.duration} • {tpl.title.split(" ").slice(0, 3).join(" ")}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-3">
            <div className="p-4 rounded-2xl bg-white/[0.05] border border-emerald-500/30">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-mono font-bold uppercase text-emerald-400">
                  Viral Opening Hook ({activeTemplate.duration})
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  Best Tool: {activeTemplate.recommendedRepo}
                </span>
              </div>
              <p className="text-sm sm:text-base font-heading font-bold text-white">
                &ldquo;{activeTemplate.hook}&rdquo;
              </p>
            </div>

            <div className="space-y-2.5">
              {activeTemplate.beats.map((beat) => (
                <div
                  key={beat.time}
                  className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col sm:flex-row sm:items-start gap-3"
                >
                  <span className="text-[11px] font-mono font-bold text-[#F5B800] bg-amber-500/15 px-2.5 py-1 rounded-lg shrink-0">
                    {beat.time}
                  </span>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                      <Video size={12} /> {beat.visual}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{beat.voiceover}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-white/[0.04] border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 mb-2">
                <Wand2 size={13} /> Instagram Caption &amp; Hashtags
              </div>
              <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line mb-4">
                {activeTemplate.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                copyText(
                  `tpl-${activeTemplate.id}`,
                  `${activeTemplate.title}\nHook: ${activeTemplate.hook}\n\n${activeTemplate.beats
                    .map((b) => `[${b.time}] Visual: ${b.visual}\nVO: ${b.voiceover}`)
                    .join("\n\n")}\n\nCaption:\n${activeTemplate.caption}`
                )
              }
              className="w-full py-3 rounded-xl bg-[#00843D] hover:bg-[#00A84F] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {copiedId === `tpl-${activeTemplate.id}` ? (
                <>
                  <Check size={14} /> Script Copied!
                </>
              ) : (
                <>
                  <Scissors size={14} /> Copy Full Script &amp; Caption
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
