"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  FileText,
  Plus,
  Mic,
  Users,
  BookOpen,
  Phone,
  Zap,
  Target,
  Edit3,
  Check,
  ChevronRight,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Template {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  tags: string[];
  sections: string[];
  popular?: boolean;
  custom?: boolean;
}

const templates: Template[] = [
  {
    id: "general",
    name: "General Meeting",
    description:
      "A flexible template for any type of meeting. Captures key points, decisions, and action items.",
    icon: Users,
    color: "#7c3aed",
    tags: ["Meeting", "General"],
    sections: ["Attendees", "Agenda", "Key Points", "Decisions", "Action Items", "Next Steps"],
    popular: true,
  },
  {
    id: "product",
    name: "Product Meeting",
    description:
      "Designed for product teams. Tracks feature discussions, priorities, and technical decisions.",
    icon: Target,
    color: "#06b6d4",
    tags: ["Product", "Engineering"],
    sections: [
      "Attendees",
      "Sprint Goals",
      "Features Discussed",
      "Technical Decisions",
      "Blockers",
      "Action Items",
    ],
    popular: true,
  },
  {
    id: "interview",
    name: "User Interview",
    description:
      "Perfect for UX research and customer discovery. Captures insights, quotes, and themes.",
    icon: Mic,
    color: "#10b981",
    tags: ["Research", "UX"],
    sections: [
      "Participant Info",
      "Interview Goals",
      "Key Insights",
      "Notable Quotes",
      "Pain Points",
      "Opportunities",
    ],
  },
  {
    id: "sales",
    name: "Sales Call",
    description:
      "Track prospect information, needs, objections, and next steps for every sales conversation.",
    icon: Phone,
    color: "#f59e0b",
    tags: ["Sales", "CRM"],
    sections: [
      "Company Info",
      "Decision Makers",
      "Current Solution",
      "Pain Points",
      "Our Solution Fit",
      "Objections",
      "Next Steps",
    ],
  },
  {
    id: "standup",
    name: "Daily Standup",
    description:
      "Quick format for daily team syncs. What was done, what's next, and any blockers.",
    icon: Zap,
    color: "#a855f7",
    tags: ["Standup", "Daily"],
    sections: ["Team Member", "Yesterday", "Today", "Blockers"],
    popular: true,
  },
  {
    id: "lecture",
    name: "Lecture / Class",
    description:
      "Optimized for students. Captures key concepts, examples, and questions during lectures.",
    icon: BookOpen,
    color: "#3b82f6",
    tags: ["Education", "Learning"],
    sections: [
      "Course / Topic",
      "Key Concepts",
      "Examples",
      "Formulas / Definitions",
      "Questions",
      "Summary",
    ],
  },
  {
    id: "brainstorm",
    name: "Brainstorm",
    description:
      "Free-form template for creative sessions. Captures ideas, themes, and selected concepts.",
    icon: Star,
    color: "#ec4899",
    tags: ["Creative", "Ideation"],
    sections: ["Topic", "Raw Ideas", "Themes", "Top Picks", "Next Steps"],
  },
  {
    id: "custom",
    name: "Custom Template",
    description:
      "Create your own template with custom sections to match your unique workflow.",
    icon: Edit3,
    color: "#6b7280",
    tags: ["Custom"],
    sections: [],
    custom: true,
  },
];

const COLORS = [
  "#7c3aed",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#a855f7",
  "#3b82f6",
  "#ec4899",
];

export default function TemplatesPage() {
  const [selected, setSelected] = useState<Template | null>(templates[0]);
  const [customName, setCustomName] = useState("");
  const [customSections, setCustomSections] = useState<string[]>([""]);
  const [customColor, setCustomColor] = useState(COLORS[0]);
  const [filter, setFilter] = useState<string>("All");

  const tags = ["All", "Meeting", "Product", "Research", "Sales", "Education", "Daily", "Creative"];

  const filtered =
    filter === "All"
      ? templates
      : templates.filter((t) => t.tags.includes(filter));

  const addSection = () => setCustomSections((prev) => [...prev, ""]);
  const removeSection = (i: number) =>
    setCustomSections((prev) => prev.filter((_, idx) => idx !== i));
  const updateSection = (i: number, val: string) =>
    setCustomSections((prev) => prev.map((s, idx) => (idx === i ? val : s)));

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <Navbar />

      <div className="pt-20 max-w-7xl mx-auto px-6 pb-20">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Templates</h1>
          <p className="text-gray-400 text-sm">
            Choose a template to structure your notes, or create your own custom format.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-all",
                filter === tag
                  ? "text-white"
                  : "text-gray-500 hover:text-gray-300"
              )}
              style={
                filter === tag
                  ? {
                      background:
                        "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                    }
                  : {
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }
              }
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Template list */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelected(template)}
                className={cn(
                  "text-left p-5 rounded-2xl border transition-all feature-card",
                  selected?.id === template.id
                    ? "border-purple-500/50"
                    : "border-transparent hover:border-white/10"
                )}
                style={{
                  background:
                    selected?.id === template.id
                      ? "rgba(124,58,237,0.1)"
                      : "rgba(15,15,26,0.6)",
                  borderColor:
                    selected?.id === template.id
                      ? "rgba(124,58,237,0.5)"
                      : "rgba(30,30,48,0.8)",
                }}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${template.color}20`,
                      border: `1px solid ${template.color}40`,
                    }}
                  >
                    <template.icon
                      className="w-5 h-5"
                      style={{ color: template.color }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    {template.popular && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: "rgba(124,58,237,0.15)",
                          color: "#a855f7",
                        }}
                      >
                        Popular
                      </span>
                    )}
                    {selected?.id === template.id && (
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{
                          background:
                            "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                        }}
                      >
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                </div>

                <h3 className="text-white font-semibold text-sm mb-1.5">
                  {template.name}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {template.description}
                </p>

                <div className="flex gap-1.5 mt-3">
                  {template.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full text-gray-600"
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>

          {/* Template detail / preview */}
          <div className="space-y-4">
            {selected && (
              <div
                className="rounded-2xl border p-5"
                style={{
                  background: "rgba(15,15,26,0.8)",
                  borderColor: "rgba(30,30,48,0.8)",
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: `${selected.color}20`,
                      border: `1px solid ${selected.color}40`,
                    }}
                  >
                    <selected.icon
                      className="w-5 h-5"
                      style={{ color: selected.color }}
                    />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm">
                      {selected.name}
                    </h3>
                  </div>
                </div>

                {selected.custom ? (
                  /* Custom template builder */
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-500 block mb-1.5">
                        Template Name
                      </label>
                      <input
                        type="text"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        placeholder="My Custom Template"
                        className="w-full px-3 py-2 rounded-lg text-sm text-white outline-none placeholder:text-gray-600"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }}
                      />
                    </div>

                    <div>
                      <label className="text-xs text-gray-500 block mb-1.5">
                        Color
                      </label>
                      <div className="flex gap-2">
                        {COLORS.map((color) => (
                          <button
                            key={color}
                            onClick={() => setCustomColor(color)}
                            className="w-6 h-6 rounded-full transition-all"
                            style={{
                              background: color,
                              outline:
                                customColor === color
                                  ? `2px solid white`
                                  : "none",
                              outlineOffset: "2px",
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-gray-500 block mb-1.5">
                        Sections
                      </label>
                      <div className="space-y-2">
                        {customSections.map((section, i) => (
                          <div key={i} className="flex gap-2">
                            <input
                              type="text"
                              value={section}
                              onChange={(e) => updateSection(i, e.target.value)}
                              placeholder={`Section ${i + 1}`}
                              className="flex-1 px-3 py-2 rounded-lg text-xs text-white outline-none placeholder:text-gray-600"
                              style={{
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.08)",
                              }}
                            />
                            {customSections.length > 1 && (
                              <button
                                onClick={() => removeSection(i)}
                                className="p-2 text-gray-600 hover:text-red-400 transition-colors"
                              >
                                ×
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          onClick={addSection}
                          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs text-gray-500 hover:text-white transition-colors border border-dashed border-white/10 hover:border-white/20"
                        >
                          <Plus className="w-3 h-3" />
                          Add Section
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Template preview */
                  <div>
                    <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-3">
                      Sections
                    </h4>
                    <div className="space-y-1.5">
                      {selected.sections.map((section, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-400"
                          style={{ background: "rgba(255,255,255,0.03)" }}
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: selected.color }}
                          />
                          {section}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Link
                  href={`/app?template=${selected.id}`}
                  className="flex items-center justify-center gap-2 w-full mt-5 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{
                    background:
                      "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                  }}
                >
                  <Mic className="w-4 h-4" />
                  Use This Template
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            )}

            {/* Tips */}
            <div
              className="rounded-xl p-4"
              style={{
                background: "rgba(6,182,212,0.05)",
                border: "1px solid rgba(6,182,212,0.15)",
              }}
            >
              <h4 className="text-cyan-400 text-xs font-semibold mb-2">
                💡 Pro Tips
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-500">
                <li>• Templates guide your AI summaries</li>
                <li>• Custom templates save to your account</li>
                <li>• Templates work in all 12 languages</li>
                <li>• Switch templates mid-recording anytime</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
