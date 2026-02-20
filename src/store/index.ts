import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { KodiMode } from '@/lib/kodi'
import type { KodiMessage, Project } from '@/lib/supabase'

// ─────────────────────────────────────────────────────────
//  Global App Store — manages state across the platform
// ─────────────────────────────────────────────────────────

// ── KODI STORE ──
interface KodiStore {
  messages: KodiMessage[]
  mode: KodiMode
  isThinking: boolean
  sessionId: string
  addMessage: (message: Omit<KodiMessage, 'id' | 'created_at'>) => void
  setMode: (mode: KodiMode) => void
  setThinking: (thinking: boolean) => void
  clearMessages: () => void
}

export const useKodiStore = create<KodiStore>()((set) => ({
  messages: [],
  mode: 'guide',
  isThinking: false,
  sessionId: crypto.randomUUID(),

  addMessage: (message) => set((state) => ({
    messages: [
      ...state.messages,
      {
        ...message,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
      }
    ]
  })),

  setMode: (mode) => set({ mode }),
  setThinking: (isThinking) => set({ isThinking }),
  clearMessages: () => set({ messages: [], sessionId: crypto.randomUUID() }),
}))

// ── EDITOR STORE ──
interface EditorFile {
  name: string
  content: string
  language: string
}

interface EditorStore {
  files: EditorFile[]
  activeFile: string
  language: string
  theme: 'vs-dark' | 'light'
  fontSize: number
  isRunning: boolean
  output: string
  currentProject?: Project

  addFile: (file: EditorFile) => void
  updateFile: (name: string, content: string) => void
  setActiveFile: (name: string) => void
  setLanguage: (language: string) => void
  setTheme: (theme: 'vs-dark' | 'light') => void
  setFontSize: (size: number) => void
  setRunning: (running: boolean) => void
  setOutput: (output: string) => void
  setProject: (project: Project) => void
  resetEditor: () => void
}

const DEFAULT_FILES: EditorFile[] = [
  {
    name: 'index.js',
    language: 'javascript',
    content: `// 👋 Welcome to VibeCode!
// Start coding below — Kodi is here if you get stuck

console.log("Hello, world!")

// Try changing the message above and clicking Run ▶
`,
  }
]

export const useEditorStore = create<EditorStore>()(
  persist(
    (set) => ({
      files: DEFAULT_FILES,
      activeFile: 'index.js',
      language: 'javascript',
      theme: 'vs-dark',
      fontSize: 14,
      isRunning: false,
      output: '',

      addFile: (file) => set((state) => ({
        files: [...state.files, file],
        activeFile: file.name,
      })),

      updateFile: (name, content) => set((state) => ({
        files: state.files.map(f => f.name === name ? { ...f, content } : f),
      })),

      setActiveFile: (activeFile) => set({ activeFile }),
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),
      setFontSize: (fontSize) => set({ fontSize }),
      setRunning: (isRunning) => set({ isRunning }),
      setOutput: (output) => set({ output }),
      setProject: (currentProject) => set({ currentProject }),
      resetEditor: () => set({ files: DEFAULT_FILES, activeFile: 'index.js', output: '' }),
    }),
    { name: 'vibecode-editor' }
  )
)

// ── USER STORE ──
interface UserStore {
  xp: number
  streak: number
  completedLessons: string[]
  currentPath: string | null
  addXP: (amount: number) => void
  completeLesson: (lessonId: string) => void
  setPath: (pathId: string) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      xp: 0,
      streak: 0,
      completedLessons: [],
      currentPath: null,

      addXP: (amount) => set((state) => ({ xp: state.xp + amount })),

      completeLesson: (lessonId) => set((state) => ({
        completedLessons: [...state.completedLessons, lessonId],
      })),

      setPath: (pathId) => set({ currentPath: pathId }),
    }),
    { name: 'vibecode-user' }
  )
)
