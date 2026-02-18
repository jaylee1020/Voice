"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { getMeeting, type Meeting } from "@/store/meetingStore";
import { formatDuration, formatDate } from "@/lib/utils";
import { Brain, Mic, Calendar, Clock, FileText, ArrowLeft, Download } from "lucide-react";
import Link from "next/link";

export default function NoteDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [meeting, setMeeting] = useState<Meeting | null>(null);

  useEffect(() => {
    const id = params.id as string;
    const data = getMeeting(id);
    if (!data) {
      router.push("/notes");
      return;
    }
    setMeeting(data);
  }, [params.id, router]);

  if (!meeting) return null;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <Navbar />
      <div className="pt-20 max-w-4xl mx-auto px-6 pb-20">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Notes
        </Link>

        <h1 className="text-2xl font-bold text-white mb-3">{meeting.title}</h1>
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-8">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formatDate(meeting.date)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDuration(meeting.duration)}
          </span>
          <span className="flex items-center gap-1">
            <FileText className="w-3 h-3" />
            {meeting.wordCount} words
          </span>
          <span
            className="px-2 py-0.5 rounded-full"
            style={{ background: "rgba(124,58,237,0.15)", color: "#a855f7" }}
          >
            {meeting.template}
          </span>
        </div>

        <div className="space-y-8">
          {meeting.summary && (
            <div>
              <h2 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-400" />
                Summary
              </h2>
              <p className="text-gray-300 leading-relaxed">{meeting.summary}</p>
            </div>
          )}

          {meeting.keyPoints.length > 0 && (
            <div>
              <h2 className="text-white font-semibold mb-3">📋 Key Points</h2>
              <ul className="space-y-2">
                {meeting.keyPoints.map((p, i) => (
                  <li key={i} className="flex gap-2 text-gray-300">
                    <span className="text-purple-400">•</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {meeting.actionItems.length > 0 && (
            <div>
              <h2 className="text-white font-semibold mb-3">✅ Action Items</h2>
              <ul className="space-y-2">
                {meeting.actionItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <div
                      className="w-4 h-4 rounded flex-shrink-0"
                      style={{ border: "1.5px solid #06b6d4" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Mic className="w-4 h-4 text-cyan-400" />
              Transcript
            </h2>
            <div className="space-y-4">
              {meeting.transcript.map((entry) => (
                <div key={entry.id} className="flex gap-3">
                  <div
                    className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: entry.color }}
                  >
                    {entry.speaker[0]}
                  </div>
                  <div>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: entry.color }}
                    >
                      {entry.speaker}
                    </span>
                    <p className="text-gray-300 text-sm mt-1">{entry.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
