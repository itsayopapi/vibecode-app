import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Types
export interface User {
  id: string;
  name: string;
  handle: string;
  avatar?: string;
  role?: string;
  primaryLanguages?: string[];
  yearsExperience?: string;
  reputation?: number;
  badges?: string[];
}

export interface Comment {
  user: User;
  content: string;
  timestamp: string;
}

export interface FeedItem {
  id: string;
  type: 'win' | 'question' | 'build' | 'knowledge_share' | 'challenge' | 'milestone';
  user: User;
  title?: string;
  content: string;
  tags?: string[];
  language?: string;
  likes: number;
  comments: Comment[];
  timestamp: string;
  codeSnippet?: string;
  projectUrl?: string;
  views?: number;
  solved?: boolean;
  answers?: any[];
}

interface CommunityState {
  feed: FeedItem[];
  users: User[];
  currentUser: User | null;
  notifications: Notification[];
  
  // Actions
  addPost: (post: Omit<FeedItem, 'id' | 'timestamp' | 'likes' | 'comments' | 'user'>) => void;
  deletePost: (postId: string) => void;
  editPost: (postId: string, updates: Partial<FeedItem>) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  deleteComment: (postId: string, commentIndex: number) => void;
  setCurrentUser: (user: User | null) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  fromUser: User;
  message: string;
  postId?: string;
  timestamp: string;
  read: boolean;
}

// Seed data for realistic demo
const seedUsers: User[] = [
  {
    id: 'u1',
    name: 'Sarah Chen',
    handle: '@sarahcodes',
    role: 'senior',
    yearsExperience: '5-10',
    primaryLanguages: ['rust', 'go', 'typescript'],
    reputation: 3420,
    badges: ['knowledge_sharer', 'bug_hunter', 'mentor'],
  },
  {
    id: 'u2', 
    name: 'Alex Rivera',
    handle: '@arivera',
    role: 'junior',
    yearsExperience: '0-1',
    primaryLanguages: ['javascript', 'python'],
    reputation: 145,
    badges: ['curious_mind'],
  },
  {
    id: 'u3',
    name: 'Marcus Johnson',
    handle: '@mjohnson',
    role: 'mid',
    yearsExperience: '3-5',
    primaryLanguages: ['react', 'node', 'postgres'],
    reputation: 890,
    badges: ['helpful'],
  },
  {
    id: 'u4',
    name: 'Priya Patel',
    handle: '@priyatech',
    role: 'staff',
    yearsExperience: '10+',
    primaryLanguages: ['go', 'kubernetes', 'terraform'],
    reputation: 5670,
    badges: ['knowledge_sharer', 'mentor', 'open_source'],
  },
  {
    id: 'u5',
    name: 'Kofi Asante',
    handle: '@koficodes',
    role: 'junior',
    yearsExperience: '0-1',
    primaryLanguages: ['javascript', 'html', 'css'],
    reputation: 230,
    badges: ['rising_star'],
  },
];

const seedFeed: FeedItem[] = [
  {
    id: 'f1',
    type: 'win',
    user: seedUsers[0],
    title: 'Finally shipped my Rust CLI tool after 3 weekends',
    content: "It parses logs 50x faster than the Python version. Learning Rust has been humbling but worth it. The borrow checker is a harsh teacher but I'm getting it now.",
    tags: ['rust', 'cli', 'performance', 'learning'],
    likes: 47,
    comments: [
      {
        user: seedUsers[3],
        content: 'Would love to see the code! Any plans to open source it?',
        timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
      },
      {
        user: seedUsers[1],
        content: "This is inspiring — I'm learning Rust too. How did you get past the initial struggle?",
        timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      },
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: 'f2',
    type: 'question',
    user: seedUsers[1],
    title: 'How do you handle state in large React apps?',
    content: "I'm working on a dashboard with 50+ components. useState is getting messy. Context? Redux? Zustand? What do you actually use in production?",
    language: 'react',
    solved: false,
    likes: 12,
    comments: [
      {
        user: seedUsers[0],
        content: 'Zustand + React Query. Keep server state separate from UI state. I wrote about this in my blog — happy to share the link!',
        timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      },
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: 'f3',
    type: 'build',
    user: seedUsers[2],
    title: 'Built a real-time collaborative code editor',
    content: 'WebSockets + Yjs for CRDTs. Supports 20+ concurrent users. Still working on conflict resolution edge cases.',
    tags: ['websockets', 'yjs', 'crdt', 'real-time'],
    likes: 89,
    comments: [],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  },
  {
    id: 'f4',
    type: 'knowledge_share',
    user: seedUsers[3],
    title: 'The mental model that made Go click for me',
    content: "Stop thinking about classes. Think about data flowing through functions. Interfaces are just contracts for behavior. Once I got that, everything else fell into place.",
    tags: ['go', 'mental-models', 'backend'],
    likes: 156,
    comments: [
      {
        user: seedUsers[2],
        content: 'This is exactly what I needed to hear. Going to revisit my Go project this weekend.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
      },
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
  },
  {
    id: 'f5',
    type: 'milestone',
    user: seedUsers[4],
    title: 'First month of coding complete!',
    content: "I built my first portfolio site, a todo app, and a weather app. It's not much but it's honest work. On to JavaScript fundamentals next!",
    tags: ['beginner', 'milestone', 'career-switch'],
    likes: 234,
    comments: [
      {
        user: seedUsers[0],
        content: 'The progress in one month is incredible! Keep going 🚀',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
      },
      {
        user: seedUsers[1],
        content: 'So inspiring! I just started too. Hope to be where you are in a month.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
      },
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
  },
];

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set, get) => ({
      feed: seedFeed,
      users: seedUsers,
      currentUser: null,
      notifications: [],

      addPost: (post) => {
        const currentUser = get().currentUser || seedUsers[0];
        const newPost: FeedItem = {
          ...post,
          id: `f${Date.now()}`,
          user: currentUser,
          timestamp: new Date().toISOString(),
          likes: 0,
          comments: [],
        };
        set({ feed: [newPost, ...get().feed] });
      },

      deletePost: (postId) => {
        set({ feed: get().feed.filter(item => item.id !== postId) });
      },

      editPost: (postId, updates) => {
        set({
          feed: get().feed.map(item => 
            item.id === postId 
              ? { ...item, ...updates, edited: true }
              : item
          )
        });
      },

      likePost: (postId) => {
        const post = get().feed.find(p => p.id === postId);
        const currentUser = get().currentUser;
        
        // Add notification if liking someone else's post
        if (post && post.user.id !== currentUser?.id) {
          get().addNotification({
            type: 'like',
            fromUser: currentUser || seedUsers[0],
            message: 'liked your post',
            postId,
          });
        }

        set({
          feed: get().feed.map(item => 
            item.id === postId 
              ? { ...item, likes: item.likes + 1 }
              : item
          )
        });
      },

      addComment: (postId, content) => {
        const currentUser = get().currentUser || seedUsers[0];
        const post = get().feed.find(p => p.id === postId);
        
        // Add notification
        if (post && post.user.id !== currentUser.id) {
          get().addNotification({
            type: 'comment',
            fromUser: currentUser,
            message: 'commented on your post',
            postId,
          });
        }

        set({
          feed: get().feed.map(item => 
            item.id === postId 
              ? { 
                  ...item, 
                  comments: [
                    ...item.comments,
                    {
                      user: currentUser,
                      content,
                      timestamp: new Date().toISOString(),
                    }
                  ]
                }
              : item
          )
        });
      },

      deleteComment: (postId, commentIndex) => {
        set({
          feed: get().feed.map(item => 
            item.id === postId 
              ? { ...item, comments: item.comments.filter((_, i) => i !== commentIndex) }
              : item
          )
        });
      },

      setCurrentUser: (user) => {
        set({ currentUser: user });
      },

      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: `n${Date.now()}`,
          timestamp: new Date().toISOString(),
          read: false,
        };
        set({ notifications: [newNotification, ...get().notifications] });
      },

      markNotificationRead: (id) => {
        set({
          notifications: get().notifications.map(n => 
            n.id === id ? { ...n, read: true } : n
          )
        });
      },

      clearNotifications: () => {
        set({ notifications: [] });
      },
    }),
    { name: 'vibecode-community' }
  )
);
