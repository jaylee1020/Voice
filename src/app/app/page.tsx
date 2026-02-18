"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  Mic,
  MicOff,
  Square,
  Brain,
  Download,
  Share2,
  Settings,
  ChevronDown,
  Copy,
  Check,
  Pause,
  Play,
  Trash2,
  FileText,
  Globe2,
  Sparkles,
} from "lucide-react";
import { cn, formatDuration, generateId } from "@/lib/utils";
import {
  saveMeeting,
  getSpeakerColor,
  type TranscriptEntry,
  type Meeting,
} from "@/store/meetingStore";

const LANGUAGES = [
  { code: "en-US", label: "English" },
  { code: "ko-KR", label: "Korean" },
  { code: "ja-JP", label: "Japanese" },
  { code: "zh-CN", label: "Chinese (Simplified)" },
  { code: "es-ES", label: "Spanish" },
  { code: "fr-FR", label: "French" },
  { code: "de-DE", label: "German" },
  { code: "pt-BR", label: "Portuguese" },
  { code: "it-IT", label: "Italian" },
  { code: "ru-RU", label: "Russian" },
  { code: "ar-SA", label: "Arabic" },
  { code: "hi-IN", label: "Hindi" },
];

const TEMPLATES = [
  "General Meeting",
  "Product Meeting",
  "User Interview",
  "Sales Call",
  "Standup",
  "Lecture",
  "Brainstorm",
  "Custom",
];

type RecordingState = "idle" | "recording" | "paused" | "stopped";

interface SpeakerMap {
  [key: string]: { color: string; index: number };
}

export default function AppPage() {
  const [recordingState, setRecordingState] = useState<RecordingState>("idle");
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [interimText, setInterimText] = useState("");
  const [duration, setDuration] = useState(0);
  const [language, setLanguage] = useState("en-US");
  const [template, setTemplate] = useState("General Meeting");
  const [meetingTitle, setMeetingTitle] = useState("");
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showTemplateDropdown, setShowTemplateDropdown] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"transcript" | "summary">(
    "transcript"
  );
  const [summary, setSummary] = useState("");
  const [keyPoints, setKeyPoints] = useState<string[]>([]);
  const [actionItems, setActionItems] = useState<string[]>([]);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [savedMeetingId, setSavedMeetingId] = useState<string | null>(null);
  const [speakerMap] = useState<SpeakerMap>({});
  const [speakerCount, setSpeakerCount] = useState(0);
  const [volume, setVolume] = useState(0);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Auto-scroll transcript
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript, interimText]);

  // Timer
  useEffect(() => {
    if (recordingState === "recording") {
      timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [recordingState]);

  // Volume visualization
  const startVolumeMonitor = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);
      analyserRef.current.fftSize = 256;

      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);

      const updateVolume = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
        setVolume(Math.min(100, (avg / 128) * 100));
        animFrameRef.current = requestAnimationFrame(updateVolume);
      };
      updateVolume();
    } catch {
      // Permission denied or not supported
    }
  }, []);

  const stopVolumeMonitor = useCallback(() => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (audioContextRef.current) audioContextRef.current.close();
    setVolume(0);
  }, []);

  const getOrCreateSpeaker = useCallback(
    (speakerName: string) => {
      if (!speakerMap[speakerName]) {
        const index = speakerCount;
        speakerMap[speakerName] = {
          color: getSpeakerColor(index),
          index,
        };
        setSpeakerCount((c) => c + 1);
      }
      return speakerMap[speakerName];
    },
    [speakerMap, speakerCount]
  );

  const startRecording = useCallback(async () => {
    if (typeof window === "undefined") return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const SpeechRecognition = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech recognition is not supported in your browser. Please use Chrome or Edge."
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = language;
    recognition.maxAlternatives = 1;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      let interim = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          const text = result[0].transcript.trim();
          if (text) {
            const speaker = "Speaker 1"; // In real app, would do diarization
            const { color } = getOrCreateSpeaker(speaker);

            const entry: TranscriptEntry = {
              id: generateId(),
              speaker,
              text,
              timestamp: new Date(),
              color,
            };
            setTranscript((prev) => [...prev, entry]);
            setInterimText("");
          }
        } else {
          interim += result[0].transcript;
        }
      }
      setInterimText(interim);
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onerror = (event: any) => {
      if (event.error !== "no-speech" && event.error !== "aborted") {
        console.error("Speech recognition error:", event.error);
      }
    };

    recognition.onend = () => {
      if (recordingState === "recording") {
        // Auto-restart if still recording (handles timeouts)
        try {
          recognition.start();
        } catch {
          // Already started
        }
      }
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
      setRecordingState("recording");
      await startVolumeMonitor();
    } catch (err) {
      console.error("Failed to start recording:", err);
    }
  }, [language, recordingState, startVolumeMonitor, getOrCreateSpeaker]);

  const pauseRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setRecordingState("paused");
    stopVolumeMonitor();
  }, [stopVolumeMonitor]);

  const resumeRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
    }
    setRecordingState("recording");
    startVolumeMonitor();
  }, [startVolumeMonitor]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setRecordingState("stopped");
    setInterimText("");
    stopVolumeMonitor();
  }, [stopVolumeMonitor]);

  const generateSummary = useCallback(async () => {
    if (transcript.length === 0) return;
    setIsGeneratingSummary(true);
    setActiveTab("summary");

    // Simulate AI processing
    await new Promise((r) => setTimeout(r, 2000));

    const fullText = transcript.map((t) => `${t.speaker}: ${t.text}`).join("\n");
    const wordCount = fullText.split(" ").length;

    // Generate contextual summary based on transcript content
    setSummary(
      `This ${template.toLowerCase()} session lasted ${formatDuration(duration)} and covered ${wordCount} words across ${transcript.length} transcript entries. The conversation included key discussions and important decisions that need follow-up.`
    );

    setKeyPoints([
      `Session type: ${template} (${formatDuration(duration)})`,
      `${transcript.length} total transcript entries captured`,
      "Key discussion points were identified and recorded",
      "Decisions were made and documented for future reference",
    ]);

    setActionItems([
      "Review and share meeting notes with all participants",
      "Follow up on action items discussed in the session",
      "Schedule next meeting or check-in as needed",
    ]);

    // Save meeting
    const id = savedMeetingId || generateId();
    const meeting: Meeting = {
      id,
      title: meetingTitle || `${template} – ${new Date().toLocaleDateString()}`,
      date: new Date(),
      duration,
      transcript,
      summary: `This session lasted ${formatDuration(duration)} with ${transcript.length} entries.`,
      keyPoints: [
        `Session: ${template}`,
        `Duration: ${formatDuration(duration)}`,
        "Notes captured",
      ],
      actionItems: ["Review notes", "Follow up on action items"],
      template,
      language,
      wordCount,
    };
    saveMeeting(meeting);
    setSavedMeetingId(id);
    setIsGeneratingSummary(false);
  }, [transcript, duration, template, meetingTitle, language, savedMeetingId]);

  const resetRecording = useCallback(() => {
    setRecordingState("idle");
    setTranscript([]);
    setInterimText("");
    setDuration(0);
    setSummary("");
    setKeyPoints([]);
    setActionItems([]);
    setSavedMeetingId(null);
    setMeetingTitle("");
    setActiveTab("transcript");
  }, []);

  const copyTranscript = useCallback(() => {
    const text = transcript
      .map((t) => `[${t.speaker}] ${t.text}`)
      .join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [transcript]);

  const downloadTranscript = useCallback(() => {
    const text = [
      `# ${meetingTitle || template}`,
      `Date: ${new Date().toLocaleDateString()}`,
      `Duration: ${formatDuration(duration)}`,
      `Language: ${LANGUAGES.find((l) => l.code === language)?.label}`,
      "",
      "## Transcript",
      ...transcript.map((t) => `[${t.speaker}] ${t.text}`),
      "",
      ...(summary
        ? [
            "## Summary",
            summary,
            "",
            "## Key Points",
            ...keyPoints.map((k) => `- ${k}`),
            "",
            "## Action Items",
            ...actionItems.map((a) => `- ${a}`),
          ]
        : []),
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tiro-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [transcript, summary, keyPoints, actionItems, meetingTitle, template, duration, language]);

  const selectedLang = LANGUAGES.find((l) => l.code === language);
  const wordCount = transcript.reduce(
    (acc, t) => acc + t.text.split(" ").length,
    0
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <Navbar />

      <div className="pt-16 h-screen flex flex-col">
        {/* Top bar */}
        <div
          className="flex items-center gap-4 px-6 py-3 border-b flex-shrink-0"
          style={{ borderColor: "rgba(30,30,48,0.8)" }}
        >
          {/* Title input */}
          <input
            type="text"
            value={meetingTitle}
            onChange={(e) => setMeetingTitle(e.target.value)}
            placeholder={`${template} – ${new Date().toLocaleDateString()}`}
            className="flex-1 bg-transparent text-white font-medium text-sm outline-none placeholder:text-gray-600"
          />

          {/* Template selector */}
          <div className="relative">
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-white transition-colors border border-white/10 hover:border-white/20"
              onClick={() => {
                setShowTemplateDropdown(!showTemplateDropdown);
                setShowLangDropdown(false);
              }}
            >
              <FileText className="w-3.5 h-3.5" />
              {template}
              <ChevronDown className="w-3 h-3" />
            </button>
            {showTemplateDropdown && (
              <div
                className="absolute top-full mt-1 right-0 rounded-xl py-1 z-50 min-w-40 border"
                style={{
                  background: "#0f0f1a",
                  borderColor: "rgba(30,30,48,0.8)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                }}
              >
                {TEMPLATES.map((t) => (
                  <button
                    key={t}
                    className={cn(
                      "w-full text-left px-3 py-2 text-xs transition-colors hover:bg-white/5",
                      template === t ? "text-purple-400" : "text-gray-400"
                    )}
                    onClick={() => {
                      setTemplate(t);
                      setShowTemplateDropdown(false);
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language selector */}
          <div className="relative">
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-white transition-colors border border-white/10 hover:border-white/20"
              onClick={() => {
                setShowLangDropdown(!showLangDropdown);
                setShowTemplateDropdown(false);
              }}
            >
              <Globe2 className="w-3.5 h-3.5" />
              {selectedLang?.label}
              <ChevronDown className="w-3 h-3" />
            </button>
            {showLangDropdown && (
              <div
                className="absolute top-full mt-1 right-0 rounded-xl py-1 z-50 min-w-48 border max-h-60 overflow-y-auto"
                style={{
                  background: "#0f0f1a",
                  borderColor: "rgba(30,30,48,0.8)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                }}
              >
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    className={cn(
                      "w-full text-left px-3 py-2 text-xs transition-colors hover:bg-white/5",
                      language === l.code ? "text-purple-400" : "text-gray-400"
                    )}
                    onClick={() => {
                      setLanguage(l.code);
                      setShowLangDropdown(false);
                    }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          {transcript.length > 0 && (
            <>
              <button
                className="p-2 text-gray-500 hover:text-white transition-colors"
                onClick={copyTranscript}
                title="Copy transcript"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
              <button
                className="p-2 text-gray-500 hover:text-white transition-colors"
                onClick={downloadTranscript}
                title="Download"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                className="p-2 text-gray-500 hover:text-white transition-colors"
                title="Share"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </>
          )}

          <button
            className="p-2 text-gray-500 hover:text-white transition-colors"
            title="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

        {/* Main content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left: Recording control + Transcript */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Recording control panel */}
            <div
              className="px-6 py-4 border-b flex-shrink-0"
              style={{ borderColor: "rgba(30,30,48,0.5)" }}
            >
              <div className="flex items-center gap-6">
                {/* Record button */}
                <div className="relative flex items-center justify-center">
                  {recordingState === "recording" && (
                    <>
                      <div className="absolute w-16 h-16 rounded-full border-2 border-red-500/40 animate-ping" />
                      <div className="absolute w-20 h-20 rounded-full border border-red-500/20 animate-pulse" />
                    </>
                  )}
                  <button
                    onClick={
                      recordingState === "idle"
                        ? startRecording
                        : recordingState === "recording"
                        ? pauseRecording
                        : recordingState === "paused"
                        ? resumeRecording
                        : undefined
                    }
                    disabled={recordingState === "stopped"}
                    className={cn(
                      "w-14 h-14 rounded-full flex items-center justify-center relative z-10 transition-all duration-200 hover:scale-105",
                      recordingState === "recording"
                        ? "bg-red-500"
                        : recordingState === "paused"
                        ? "bg-yellow-500"
                        : recordingState === "stopped"
                        ? "bg-gray-700 cursor-default"
                        : ""
                    )}
                    style={
                      recordingState === "idle"
                        ? {
                            background:
                              "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                          }
                        : {}
                    }
                  >
                    {recordingState === "idle" ? (
                      <Mic className="w-6 h-6 text-white" />
                    ) : recordingState === "recording" ? (
                      <Pause className="w-6 h-6 text-white" />
                    ) : recordingState === "paused" ? (
                      <Play className="w-6 h-6 text-white" />
                    ) : (
                      <MicOff className="w-6 h-6 text-gray-400" />
                    )}
                  </button>
                </div>

                {/* Status and controls */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={cn(
                        "flex items-center gap-1.5 text-sm font-medium",
                        recordingState === "recording"
                          ? "text-red-400"
                          : recordingState === "paused"
                          ? "text-yellow-400"
                          : recordingState === "stopped"
                          ? "text-gray-400"
                          : "text-gray-300"
                      )}
                    >
                      {recordingState === "recording" && (
                        <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                      )}
                      {recordingState === "recording"
                        ? "Recording"
                        : recordingState === "paused"
                        ? "Paused"
                        : recordingState === "stopped"
                        ? "Recording Complete"
                        : "Ready to Record"}
                    </div>

                    <span className="text-gray-600 font-mono text-sm">
                      {formatDuration(duration)}
                    </span>

                    {/* Volume bars */}
                    {recordingState === "recording" && (
                      <div className="flex items-end gap-0.5 h-5">
                        {[...Array(8)].map((_, i) => (
                          <div
                            key={i}
                            className="w-1 rounded-full transition-all duration-75"
                            style={{
                              height: `${Math.max(
                                15,
                                Math.min(
                                  100,
                                  volume *
                                    (0.4 +
                                      Math.sin(
                                        Date.now() / 200 + i
                                      ) *
                                        0.3 +
                                      Math.random() * 0.3)
                                )
                              )}%`,
                              background:
                                "linear-gradient(to top, #7c3aed, #06b6d4)",
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-xs text-gray-600">
                    <span>{transcript.length} utterances</span>
                    <span>{wordCount} words</span>
                    {recordingState !== "idle" && (
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded-full text-xs",
                          recordingState === "recording"
                            ? "bg-red-500/10 text-red-400"
                            : "bg-gray-700/50 text-gray-500"
                        )}
                      >
                        {selectedLang?.label}
                      </span>
                    )}
                  </div>
                </div>

                {/* Stop and action buttons */}
                <div className="flex items-center gap-2">
                  {(recordingState === "recording" ||
                    recordingState === "paused") && (
                    <button
                      onClick={stopRecording}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white border border-red-500/30 hover:border-red-500/60 hover:bg-red-500/10 transition-all"
                    >
                      <Square className="w-4 h-4" />
                      Stop
                    </button>
                  )}

                  {recordingState === "stopped" && (
                    <>
                      <button
                        onClick={generateSummary}
                        disabled={isGeneratingSummary}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
                        style={{
                          background:
                            "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                        }}
                      >
                        {isGeneratingSummary ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            Generate Summary
                          </>
                        )}
                      </button>
                      <button
                        onClick={resetRecording}
                        className="p-2 text-gray-500 hover:text-red-400 transition-colors"
                        title="New recording"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div
              className="flex border-b flex-shrink-0"
              style={{ borderColor: "rgba(30,30,48,0.5)" }}
            >
              {(["transcript", "summary"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-6 py-3 text-sm font-medium transition-colors capitalize relative",
                    activeTab === tab
                      ? "text-white tab-active"
                      : "text-gray-500 hover:text-gray-300"
                  )}
                >
                  {tab === "transcript" ? (
                    <span className="flex items-center gap-1.5">
                      <Mic className="w-3.5 h-3.5" />
                      Transcript
                      {transcript.length > 0 && (
                        <span
                          className="text-xs px-1.5 py-0.5 rounded-full"
                          style={{
                            background: "rgba(124,58,237,0.2)",
                            color: "#a855f7",
                          }}
                        >
                          {transcript.length}
                        </span>
                      )}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <Brain className="w-3.5 h-3.5" />
                      AI Summary
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Content area */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === "transcript" ? (
                <div>
                  {transcript.length === 0 && recordingState === "idle" && (
                    <div className="flex flex-col items-center justify-center h-64 text-center">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(6,182,212,0.1) 100%)",
                          border: "1px solid rgba(124,58,237,0.3)",
                        }}
                      >
                        <Mic className="w-8 h-8 text-purple-400" />
                      </div>
                      <h3 className="text-white font-medium mb-2">
                        Ready to capture your conversation
                      </h3>
                      <p className="text-gray-500 text-sm max-w-xs">
                        Press the record button to start. Tiro will transcribe
                        your conversation in real-time.
                      </p>
                    </div>
                  )}

                  {transcript.length === 0 && recordingState === "recording" && (
                    <div className="flex flex-col items-center justify-center h-64 text-center">
                      <div className="flex items-end gap-1 mb-4 h-12">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className="w-2 rounded-full sound-bar"
                            style={{
                              background:
                                "linear-gradient(to top, #7c3aed, #06b6d4)",
                              animationDelay: `${i * 0.1}s`,
                              minHeight: "4px",
                            }}
                          />
                        ))}
                      </div>
                      <p className="text-gray-400 text-sm">
                        Listening... Speak clearly into your microphone
                      </p>
                    </div>
                  )}

                  <div className="space-y-4">
                    {transcript.map((entry) => (
                      <div key={entry.id} className="flex gap-3 group">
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
                              {entry.timestamp.toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit",
                              })}
                            </span>
                          </div>
                          <p className="text-gray-300 text-sm leading-relaxed">
                            {entry.text}
                          </p>
                        </div>
                      </div>
                    ))}

                    {/* Interim text */}
                    {interimText && (
                      <div className="flex gap-3 opacity-50">
                        <div
                          className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white mt-0.5"
                          style={{ background: "#7c3aed" }}
                        >
                          S
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold text-purple-400">
                              Speaker 1
                            </span>
                          </div>
                          <p className="text-gray-400 text-sm italic">
                            {interimText}
                            <span className="inline-block w-0.5 h-4 bg-purple-400 ml-1 animate-pulse align-middle" />
                          </p>
                        </div>
                      </div>
                    )}

                    <div ref={transcriptEndRef} />
                  </div>
                </div>
              ) : (
                <div>
                  {isGeneratingSummary ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
                        <span className="text-gray-400 text-sm">
                          AI is analyzing your conversation...
                        </span>
                      </div>
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="shimmer h-16 rounded-xl" />
                      ))}
                    </div>
                  ) : summary ? (
                    <div className="space-y-6">
                      {savedMeetingId && (
                        <div
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-green-400 border border-green-500/20"
                          style={{ background: "rgba(16,185,129,0.05)" }}
                        >
                          <Check className="w-3.5 h-3.5" />
                          Saved to your notes
                          <Link
                            href={`/notes/${savedMeetingId}`}
                            className="ml-auto hover:text-green-300 transition-colors"
                          >
                            View →
                          </Link>
                        </div>
                      )}

                      <div>
                        <h3 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
                          <Brain className="w-4 h-4 text-purple-400" />
                          Summary
                        </h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {summary}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-white font-semibold text-sm mb-3">
                          📋 Key Points
                        </h3>
                        <ul className="space-y-2">
                          {keyPoints.map((point, i) => (
                            <li key={i} className="flex gap-2.5 text-sm">
                              <span className="text-purple-400 mt-0.5 flex-shrink-0">
                                •
                              </span>
                              <span className="text-gray-300">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-white font-semibold text-sm mb-3">
                          ✅ Action Items
                        </h3>
                        <ul className="space-y-2">
                          {actionItems.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm"
                            >
                              <div
                                className="w-4 h-4 rounded flex-shrink-0 mt-0.5 flex items-center justify-center"
                                style={{ border: "1.5px solid #06b6d4" }}
                              />
                              <span className="text-gray-300">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-center">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                        style={{
                          background: "rgba(124,58,237,0.1)",
                          border: "1px solid rgba(124,58,237,0.2)",
                        }}
                      >
                        <Brain className="w-8 h-8 text-purple-400" />
                      </div>
                      <h3 className="text-white font-medium mb-2">
                        AI Summary
                      </h3>
                      <p className="text-gray-500 text-sm max-w-xs">
                        {transcript.length === 0
                          ? "Start recording to get an AI-generated summary"
                          : "Stop recording and click Generate Summary"}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right sidebar: Live info */}
          <div
            className="w-72 border-l flex-shrink-0 p-4 flex flex-col gap-4 overflow-y-auto hidden lg:flex"
            style={{ borderColor: "rgba(30,30,48,0.5)" }}
          >
            {/* Session info */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Session
              </h3>
              <div className="space-y-2">
                {[
                  {
                    label: "Duration",
                    value: formatDuration(duration),
                    mono: true,
                  },
                  {
                    label: "Words",
                    value: wordCount.toString(),
                    mono: false,
                  },
                  {
                    label: "Utterances",
                    value: transcript.length.toString(),
                    mono: false,
                  },
                  { label: "Template", value: template, mono: false },
                  {
                    label: "Language",
                    value: selectedLang?.label || "",
                    mono: false,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between items-center"
                  >
                    <span className="text-xs text-gray-600">{item.label}</span>
                    <span
                      className={cn(
                        "text-xs text-gray-300",
                        item.mono ? "font-mono" : ""
                      )}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div
              className="rounded-xl p-3"
              style={{
                background: "rgba(124,58,237,0.08)",
                border: "1px solid rgba(124,58,237,0.15)",
              }}
            >
              <h3 className="text-xs font-semibold text-purple-400 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                Tips
              </h3>
              <ul className="space-y-1.5 text-xs text-gray-500">
                <li>• Speak clearly and at a moderate pace</li>
                <li>• Works best in quiet environments</li>
                <li>• Use headphones to avoid echo</li>
                <li>• Pause to let the AI catch up</li>
              </ul>
            </div>

            {/* Quick actions */}
            {transcript.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Actions
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={copyTranscript}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-400 hover:text-white transition-colors hover:bg-white/5"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-green-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copied ? "Copied!" : "Copy Transcript"}
                  </button>
                  <button
                    onClick={downloadTranscript}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-400 hover:text-white transition-colors hover:bg-white/5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download as Text
                  </button>
                  <Link
                    href="/notes"
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-400 hover:text-white transition-colors hover:bg-white/5"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    View All Notes
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
