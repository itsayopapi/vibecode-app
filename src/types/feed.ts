// src/types/feed.ts
type FeedItem = 
  | { type: 'win'; user: User; title: string; description: string; tags: string[]; likes: number; comments: Comment[]; timestamp: string }
  | { type: 'question'; user: User; title: string; content: string; language: string; solved: boolean; answers: Answer[]; views: number }
  | { type: 'build'; user: User; project: Project; description: string; demoUrl?: string; feedback: Feedback[] }
  | { type: 'challenge'; user: User; challenge: Challenge; attempts: Attempt[]; leaderboard: LeaderboardEntry[] }
  | { type: 'milestone'; user: User; milestone: string; xpGained: number; celebratedBy: User[] }
  | { type: 'knowledge_share'; user: User; title: string; content: string; codeSnippet?: string; votes: number }