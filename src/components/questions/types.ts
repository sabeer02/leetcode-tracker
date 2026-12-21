export type DifficultyType = "EASY" | "MEDIUM" | "HARD";
export type StatusType = "TODO" | "ATTEMPTED" | "SOLVED";
export type AttemptOutcomeType = "SOLVED" | "PARTIAL" | "FAILED";

export interface AttemptLogItem {
  id: string;
  attemptedAt: string;
  outcome: AttemptOutcomeType;
  durationMinutes: number | null;
  timeComplexity: string | null;
  spaceComplexity: string | null;
  takeaways: string | null;
}

export interface QuestionRow {
  userProblemId: string;
  problemId: string;
  leetcodeId: number | null;
  slug: string;
  title: string;
  difficulty: DifficultyType;
  url: string;
  hasGuide?: boolean;
  whatItTeaches: string | null;
  tags: string[];
  topics: string[];
  tracks: string[];
  primaryTopic: string;
  primaryTrack: string;
  sortOrder: number;
  status: StatusType;
  confidenceScore: number;
  attemptCount: number;
  timeComplexity: string | null;
  spaceComplexity: string | null;
  notes: string | null;
  lastAttemptedAt: string | null;
  nextReviewAt: string | null;
  attemptLogs: AttemptLogItem[];
}

export interface QuestionFacets {
  tracks: string[];
  topics: { topic: string; track: string }[];
}
