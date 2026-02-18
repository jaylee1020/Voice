// Simple in-memory store using localStorage for persistence
export interface TranscriptEntry {
  id: string;
  speaker: string;
  text: string;
  timestamp: Date;
  color: string;
}

export interface Meeting {
  id: string;
  title: string;
  date: Date;
  duration: number; // seconds
  transcript: TranscriptEntry[];
  summary: string;
  keyPoints: string[];
  actionItems: string[];
  template: string;
  language: string;
  wordCount: number;
}

const STORAGE_KEY = "tiro_meetings";

const SPEAKER_COLORS = [
  "#7c3aed",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#a855f7",
  "#3b82f6",
];

export function saveMeeting(meeting: Meeting): void {
  if (typeof window === "undefined") return;
  const meetings = getMeetings();
  const existing = meetings.findIndex((m) => m.id === meeting.id);
  if (existing >= 0) {
    meetings[existing] = meeting;
  } else {
    meetings.unshift(meeting);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(meetings));
}

export function getMeetings(): Meeting[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const meetings = JSON.parse(data);
    // Revive Date objects
    return meetings.map((m: Meeting) => ({
      ...m,
      date: new Date(m.date),
      transcript: m.transcript.map((t: TranscriptEntry) => ({
        ...t,
        timestamp: new Date(t.timestamp),
      })),
    }));
  } catch {
    return [];
  }
}

export function getMeeting(id: string): Meeting | null {
  const meetings = getMeetings();
  return meetings.find((m) => m.id === id) || null;
}

export function deleteMeeting(id: string): void {
  if (typeof window === "undefined") return;
  const meetings = getMeetings().filter((m) => m.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(meetings));
}

export function getSpeakerColor(speakerIndex: number): string {
  return SPEAKER_COLORS[speakerIndex % SPEAKER_COLORS.length];
}

export function generateMockSummary(transcript: TranscriptEntry[]): {
  summary: string;
  keyPoints: string[];
  actionItems: string[];
} {
  if (transcript.length === 0) {
    return { summary: "", keyPoints: [], actionItems: [] };
  }

  const fullText = transcript.map((t) => t.text).join(" ");
  const wordCount = fullText.split(" ").length;

  return {
    summary: `This meeting covered ${wordCount} words of discussion across ${transcript.length} utterances. Key topics were discussed and decisions were made.`,
    keyPoints: [
      "Meeting objectives were discussed and aligned",
      "Key decisions were made by the team",
      "Next steps were identified and assigned",
    ],
    actionItems: [
      "Follow up on discussed items",
      "Schedule next meeting",
      "Share meeting notes with team",
    ],
  };
}

// Seed some demo data if empty
export function seedDemoData(): void {
  if (typeof window === "undefined") return;
  const meetings = getMeetings();
  if (meetings.length > 0) return;

  const demoMeetings: Meeting[] = [
    {
      id: "demo-1",
      title: "Q4 Product Roadmap Review",
      date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      duration: 2847,
      transcript: [
        {
          id: "t1",
          speaker: "Alex Kim",
          text: "Let's start by reviewing what we shipped in Q3 and what's planned for Q4.",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          color: "#7c3aed",
        },
        {
          id: "t2",
          speaker: "Jordan Lee",
          text: "Q3 was strong. We launched the mobile app, improved transcription accuracy by 23%, and added 5 new language models.",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 30000),
          color: "#06b6d4",
        },
        {
          id: "t3",
          speaker: "Sam Park",
          text: "For Q4, I'm proposing we focus on the enterprise features — SSO, team workspaces, and admin dashboard.",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 60000),
          color: "#10b981",
        },
        {
          id: "t4",
          speaker: "Alex Kim",
          text: "Agreed. The enterprise tier is going to be crucial for our Series A. Let's make sure we have those ready by November.",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 90000),
          color: "#7c3aed",
        },
      ],
      summary:
        "The team reviewed Q3 achievements including mobile app launch and transcription improvements. For Q4, the focus will be on enterprise features (SSO, team workspaces, admin dashboard) to prepare for Series A fundraising.",
      keyPoints: [
        "Q3: Mobile app launched, 23% accuracy improvement, 5 new languages",
        "Q4 focus: Enterprise features (SSO, workspaces, admin dashboard)",
        "Target: Enterprise features ready by November for Series A",
      ],
      actionItems: [
        "Sam: Draft enterprise feature specs by end of week",
        "Jordan: Research competitor enterprise offerings",
        "Alex: Schedule design review for admin dashboard",
      ],
      template: "Product Meeting",
      language: "English",
      wordCount: 89,
    },
    {
      id: "demo-2",
      title: "User Interview: Enterprise Customer",
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Yesterday
      duration: 1823,
      transcript: [
        {
          id: "t1",
          speaker: "Interviewer",
          text: "Tell me about your biggest pain point with meeting documentation currently.",
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
          color: "#7c3aed",
        },
        {
          id: "t2",
          speaker: "Customer",
          text: "We spend so much time after every meeting writing up notes and action items. It takes 30 minutes to document a 30-minute meeting.",
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000 + 20000),
          color: "#06b6d4",
        },
        {
          id: "t3",
          speaker: "Customer",
          text: "And then half the time people disagree on what was decided because everyone took different notes.",
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000 + 40000),
          color: "#06b6d4",
        },
      ],
      summary:
        "User interview with enterprise customer revealed critical pain points: post-meeting documentation consumes equal time to the meeting itself (30min for 30min meeting), and inconsistent notes lead to disagreements about decisions.",
      keyPoints: [
        "Post-meeting documentation takes as long as the meeting itself",
        "Inconsistent notes cause disagreements about decisions",
        "High motivation to automate meeting documentation",
      ],
      actionItems: [
        "Share interview recording with product team",
        "Add to user research repository",
        "Follow up with customer in 2 weeks",
      ],
      template: "User Interview",
      language: "English",
      wordCount: 67,
    },
    {
      id: "demo-3",
      title: "Weekly Standup",
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      duration: 423,
      transcript: [
        {
          id: "t1",
          speaker: "Team",
          text: "Quick standup: everyone share what you did yesterday, what you're doing today, and any blockers.",
          timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
          color: "#7c3aed",
        },
      ],
      summary: "Weekly team standup covering progress updates and blockers.",
      keyPoints: ["Team made progress on assigned tasks", "No major blockers reported"],
      actionItems: ["Continue work on assigned items", "Sync async on any blockers"],
      template: "Standup",
      language: "English",
      wordCount: 23,
    },
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(demoMeetings));
}
