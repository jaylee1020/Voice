"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  Search,
  Mic,
  Calendar,
  Clock,
  FileText,
  Trash2,
  ChevronRight,
  Brain,
  MessageSquare,
  Send,
} from "lucide-react";
import { cn, formatDate, formatDuration } from "@/lib/utils";
import {
  getMeetings,
  deleteMeeting,
  seedDemoData,
  type Meeting,
} from "@/store/meetingStore";

export default function NotesPage() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiHistory, setAiHistory] = useState<
    { role: "user" | "ai"; text: string }[]
  >([]);

  useEffect(() => {
    seedDemoData();
    const data = getMeetings();
    setMeetings(data);
    if (data.length > 0) setSelectedId(data[0].id);
  }, []);

  const filtered = meetings.filter(
    (m) =>
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.summary.toLowerCase().includes(search.toLowerCase()) ||
      m.transcript.some((t) =>
        t.text.toLowerCase().includes(search.toLowerCase())
      )
  );

  const selected = meetings.find((m) => m.id === selectedId);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteMeeting(id);
    const updated = getMeetings();
    setMeetings(updated);
    if (selectedId === id) {
      setSelectedId(updated[0]?.id || null);
    }
  };

  const handleAiQuery = async () => {
    if (!aiQuery.trim()) return;
    const query = aiQuery;
    setAiQuery("");
    setAiHistory((prev) => [...prev, { role: "user", text: query }]);
    setIsAiLoading(true);

    // Simulate AI response
    await new Promise((r) => setTimeout(r, 1500));

    const context = meetings
      .map(
        (m) =>
          `Meeting: ${m.title}\nDate: ${formatDate(m.date)}\nSummary: ${m.summary}`
      )
      .join("\n\n");

    let response =
      "Based on your meeting history, I can see that you have had several productive sessions. ";

    if (query.toLowerCase().includes("action")) {
      response =
        "Looking at your recent meetings, here are the outstanding action items:\n\n" +
        meetings
          .flatMap((m) => m.actionItems.map((a) => `• (${m.title}) ${a}`))
          .join("\n");
    } else if (
      query.toLowerCase().includes("summary") ||
      query.toLowerCase().includes("summar")
    ) {
      response = selected
        ? `Summary of "${selected.title}":\n\n${selected.summary}`
        : "Please select a meeting to summarize.";
    } else {
      response = `I found ${meetings.length} meetings in your history. ${context.substring(0, 200)}... Ask me about action items, summaries, or specific topics!`;
    }

    setAiHistory((prev) => [...prev, { role: "ai", text: response }]);
    setAiResponse(response);
    setIsAiLoading(false);
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <Navbar />

      <div className="pt-16 h-screen flex overflow-hidden">
        {/* Left sidebar: Meeting list */}
        <div
          className="w-80 border-r flex-shrink-0 flex flex-col"
          style={{ borderColor: "rgba(30,30,48,0.5)" }}
        >
          {/* Header */}
          <div
            className="px-4 py-4 border-b flex-shrink-0"
            style={{ borderColor: "rgba(30,30,48,0.5)" }}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-white font-semibold">Notes</h2>
              <Link
                href="/app"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-all hover:opacity-90"
                style={{
                  background:
                    "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                }}
              >
                <Mic className="w-3 h-3" />
                New
              </Link>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notes..."
                className="w-full pl-8 pr-4 py-2 rounded-lg text-sm outline-none text-gray-300 placeholder:text-gray-600"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              />
            </div>
          </div>

          {/* Meeting list */}
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="p-4 text-center">
                <p className="text-gray-600 text-sm">No notes found</p>
              </div>
            ) : (
              filtered.map((meeting) => (
                <button
                  key={meeting.id}
                  onClick={() => setSelectedId(meeting.id)}
                  className={cn(
                    "w-full text-left px-4 py-3 border-b transition-all group relative",
                    selectedId === meeting.id
                      ? "bg-purple-500/10 border-purple-500/20"
                      : "hover:bg-white/3 border-transparent"
                  )}
                  style={{ borderBottomColor: "rgba(30,30,48,0.5)" }}
                >
                  {selectedId === meeting.id && (
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-purple-500 rounded-r" />
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white text-sm font-medium truncate mb-1">
                        {meeting.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-gray-600 mb-1.5">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(meeting.date)}</span>
                        <Clock className="w-3 h-3" />
                        <span>{formatDuration(meeting.duration)}</span>
                      </div>
                      {meeting.summary && (
                        <p className="text-gray-500 text-xs line-clamp-2">
                          {meeting.summary}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={(e) => handleDelete(meeting.id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-gray-600 hover:text-red-400 transition-all flex-shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mt-1.5">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: "rgba(124,58,237,0.15)",
                        color: "#a855f7",
                      }}
                    >
                      {meeting.template}
                    </span>
                    <span className="text-xs text-gray-700">
                      {meeting.wordCount}w
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Main: Note detail */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {selected ? (
            <>
              {/* Note header */}
              <div
                className="px-6 py-4 border-b flex-shrink-0"
                style={{ borderColor: "rgba(30,30,48,0.5)" }}
              >
                <h1 className="text-white font-semibold text-lg mb-1">
                  {selected.title}
                </h1>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {selected.date.toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDuration(selected.duration)}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    {selected.wordCount} words
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full text-xs"
                    style={{
                      background: "rgba(124,58,237,0.15)",
                      color: "#a855f7",
                    }}
                  >
                    {selected.template}
                  </span>
                </div>
              </div>

              {/* Note content */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-3xl space-y-8">
                  {/* Summary */}
                  {selected.summary && (
                    <div>
                      <h2 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
                        <Brain className="w-4 h-4 text-purple-400" />
                        AI Summary
                      </h2>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {selected.summary}
                      </p>
                    </div>
                  )}

                  {/* Key Points */}
                  {selected.keyPoints.length > 0 && (
                    <div>
                      <h2 className="text-white font-semibold text-sm mb-3">
                        📋 Key Points
                      </h2>
                      <ul className="space-y-2">
                        {selected.keyPoints.map((point, i) => (
                          <li key={i} className="flex gap-2.5 text-sm">
                            <span className="text-purple-400 flex-shrink-0 mt-0.5">
                              •
                            </span>
                            <span className="text-gray-300">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Items */}
                  {selected.actionItems.length > 0 && (
                    <div>
                      <h2 className="text-white font-semibold text-sm mb-3">
                        ✅ Action Items
                      </h2>
                      <ul className="space-y-2">
                        {selected.actionItems.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm">
                            <div
                              className="w-4 h-4 rounded flex-shrink-0 mt-0.5"
                              style={{ border: "1.5px solid #06b6d4" }}
                            />
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Transcript */}
                  <div>
                    <h2 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                      <Mic className="w-4 h-4 text-cyan-400" />
                      Transcript
                      <span className="text-xs text-gray-600 font-normal">
                        {selected.transcript.length} entries
                      </span>
                    </h2>
                    <div className="space-y-4">
                      {selected.transcript.map((entry) => (
                        <div key={entry.id} className="flex gap-3">
                          <div
                            className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white mt-0.5"
                            style={{ background: entry.color }}
                          >
                            {entry.speaker[0]}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span
                                className="text-xs font-semibold"
                                style={{ color: entry.color }}
                              >
                                {entry.speaker}
                              </span>
                              <span className="text-xs text-gray-600">
                                {entry.timestamp instanceof Date
                                  ? entry.timestamp.toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })
                                  : ""}
                              </span>
                            </div>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              {entry.text}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <FileText className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                <h3 className="text-white font-medium mb-2">No notes yet</h3>
                <p className="text-gray-500 text-sm mb-6">
                  Start recording to create your first note
                </p>
                <Link
                  href="/app"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                  }}
                >
                  <Mic className="w-4 h-4" />
                  Start Recording
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar: AI Memory */}
        <div
          className="w-80 border-l flex-shrink-0 flex flex-col hidden xl:flex"
          style={{ borderColor: "rgba(30,30,48,0.5)" }}
        >
          <div
            className="px-4 py-4 border-b flex-shrink-0"
            style={{ borderColor: "rgba(30,30,48,0.5)" }}
          >
            <h3 className="text-white font-semibold text-sm flex items-center gap-2">
              <Brain className="w-4 h-4 text-purple-400" />
              AI Memory
            </h3>
            <p className="text-gray-600 text-xs mt-1">
              Ask anything about your meetings
            </p>
          </div>

          {/* Chat history */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {aiHistory.length === 0 ? (
              <div className="space-y-2">
                {[
                  "What were the action items from yesterday?",
                  "Summarize my last meeting",
                  "What decisions were made this week?",
                  "Who mentioned the mobile app?",
                ].map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => setAiQuery(suggestion)}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs text-gray-400 hover:text-white transition-all hover:bg-white/5 border border-transparent hover:border-white/10"
                  >
                    <MessageSquare className="w-3 h-3 inline mr-1.5 text-purple-400" />
                    {suggestion}
                  </button>
                ))}
              </div>
            ) : (
              aiHistory.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "rounded-xl p-3 text-xs",
                    msg.role === "user"
                      ? "ml-4 text-white"
                      : "mr-4 text-gray-300"
                  )}
                  style={
                    msg.role === "user"
                      ? {
                          background:
                            "linear-gradient(135deg, rgba(124,58,237,0.3) 0%, rgba(6,182,212,0.2) 100%)",
                          border: "1px solid rgba(124,58,237,0.3)",
                        }
                      : {
                          background: "rgba(15,15,26,0.8)",
                          border: "1px solid rgba(30,30,48,0.8)",
                        }
                  }
                >
                  {msg.role === "ai" && (
                    <div className="flex items-center gap-1 mb-1.5 text-purple-400 font-medium">
                      <Brain className="w-3 h-3" />
                      Tiro AI
                    </div>
                  )}
                  <p className="leading-relaxed whitespace-pre-line">
                    {msg.text}
                  </p>
                </div>
              ))
            )}

            {isAiLoading && (
              <div
                className="rounded-xl p-3 mr-4"
                style={{
                  background: "rgba(15,15,26,0.8)",
                  border: "1px solid rgba(30,30,48,0.8)",
                }}
              >
                <div className="flex items-center gap-1.5 text-purple-400 mb-1.5 text-xs font-medium">
                  <Brain className="w-3 h-3" />
                  Tiro AI
                </div>
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* AI input */}
          <div
            className="p-3 border-t flex-shrink-0"
            style={{ borderColor: "rgba(30,30,48,0.5)" }}
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAiQuery()}
                placeholder="Ask about your meetings..."
                className="flex-1 px-3 py-2 rounded-lg text-xs outline-none text-gray-300 placeholder:text-gray-600"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              />
              <button
                onClick={handleAiQuery}
                disabled={!aiQuery.trim() || isAiLoading}
                className="p-2 rounded-lg transition-all hover:opacity-90 disabled:opacity-40"
                style={{
                  background:
                    "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                }}
              >
                <Send className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
