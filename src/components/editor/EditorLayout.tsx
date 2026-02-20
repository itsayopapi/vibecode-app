'use client'
import { useState, useRef, useCallback, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEditorStore, useKodiStore } from '@/store'
import { LANGUAGE_NAMES } from '@/lib/utils'
import KodiPanel from '@/components/kodi/KodiPanel'

// Monaco must be dynamically imported — never rendered server-side
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center bg-[#1e1e1e]">
      <div className="flex items-center gap-2 font-mono text-xs text-muted">
        <span className="w-4 h-4 border-2 border-lime border-t-transparent rounded-full animate-spin" />
        Loading editor...
      </div>
    </div>
  ),
})

// ─────────────────────────────────────────────────────────────────────────────
// LESSON PANEL — shown when coming from a lesson (e.g. /editor?lesson=3)
// This is what makes the IDE feel like a learning environment, not just a sandbox
// ─────────────────────────────────────────────────────────────────────────────
const CURRENT_LESSON = {
  n: 3,
  title: 'Build a to-do app',
  objective: 'Create a working to-do list that can add items, mark them done, and delete them.',
  steps: [
    { done: true,  text: 'Create an input field and an Add button' },
    { done: true,  text: 'Capture the input value with JavaScript' },
    { done: false, text: 'Add the new item to the list on click'   },
    { done: false, text: 'Add a delete button to each item'        },
    { done: false, text: 'Mark items complete by clicking them'    },
  ],
  hint: "Try using document.createElement('li') to make new list items dynamically.",
  xp: 100,
}

const LANGUAGES = ['javascript','typescript','python','html','css','json']

const DEFAULT_CODE: Record<string,string> = {
  javascript: `// Lesson 3 — Build a to-do app
// Complete the steps in the panel on the left
// Ask Kodi for a hint if you get stuck!

const input  = document.querySelector('#todo-input')
const button = document.querySelector('#add-btn')
const list   = document.querySelector('#todo-list')

button.addEventListener('click', () => {
  const text = input.value.trim()
  if (!text) return

  // TODO: Create a new list item and add it to the list
  // Hint: use document.createElement('li')

  input.value = ''
})
`,
  typescript: `// TypeScript starter
const greet = (name: string): string => {
  return \`Hello, \${name}!\`
}
console.log(greet("developer"))
`,
  python: `# Python starter
def greet(name: str) -> str:
    return f"Hello, {name}!"

print(greet("world"))
`,
  html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My To-Do App</title>
  <style>
    body { font-family: sans-serif; max-width: 480px; margin: 2rem auto; background: #111; color: #f0f0f8; }
    h1   { color: #c6f135; }
    input, button { padding: 8px 14px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.05); color: white; }
    button { background: #c6f135; color: #080810; font-weight: 700; cursor: pointer; margin-left: 8px; }
    li   { padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.07); cursor: pointer; }
    li.done { text-decoration: line-through; opacity: 0.4; }
  </style>
</head>
<body>
  <h1>My To-Do App ✅</h1>
  <div>
    <input id="todo-input" type="text" placeholder="Add a task..." />
    <button id="add-btn">Add</button>
  </div>
  <ul id="todo-list"></ul>

  <script src="app.js"></script>
</body>
</html>
`,
  css: `/* Your CSS here */
body {
  margin: 0;
  padding: 2rem;
  background: #080810;
  color: #f0f0f8;
  font-family: sans-serif;
}
h1 { color: #c6f135; }
`,
  json: `{
  "name": "my-project",
  "version": "1.0.0"
}
`,
}

// ─────────────────────────────────────────────────────────────────────────────
// XP TOAST — shown after lesson completion
// ─────────────────────────────────────────────────────────────────────────────
function XPToast({ xp, onClose }: { xp: number; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t) }, [onClose])
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-lime text-bg rounded-2xl px-6 py-4 flex items-center gap-4 shadow-[0_0_40px_rgba(198,241,53,0.4)] animate-bounce">
      <div className="text-3xl">🏆</div>
      <div>
        <div className="font-syne font-extrabold text-lg">+{xp} XP earned!</div>
        <div className="font-mono text-xs text-bg/70">Lesson complete — ready to share?</div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SHARE MODAL — the "share" step after completing a lesson
// ─────────────────────────────────────────────────────────────────────────────
function ShareModal({ projectName, onClose }: { projectName: string; onClose: () => void }) {
  const [shared, setShared] = useState(false)
  const [msg, setMsg] = useState(`Just finished Lesson 3 and built my first to-do app! 🎉 #vibecode`)
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-card border border-white/[0.1] rounded-2xl p-6 w-full max-w-md shadow-[0_0_60px_rgba(0,0,0,0.6)]">
        {!shared ? (
          <>
            <div className="text-4xl mb-3">🎉</div>
            <h3 className="font-syne font-extrabold text-2xl tracking-tight mb-1">Nice work!</h3>
            <p className="font-mono text-sm text-muted2 mb-5">
              You just finished <strong className="text-white">Lesson 3</strong> and built a real to-do app. Share it with the community — someone out there is exactly where you were last week.
            </p>
            <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={3}
              className="w-full bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 font-mono text-sm text-white outline-none focus:border-lime/30 resize-none mb-4" />
            <div className="flex gap-3">
              <button onClick={() => setShared(true)}
                className="flex-1 bg-lime text-bg font-syne font-extrabold py-2.5 rounded-full hover:shadow-[0_0_20px_rgba(198,241,53,0.25)] transition-all">
                Share to community →
              </button>
              <button onClick={onClose}
                className="border border-white/[0.1] text-muted font-mono text-sm px-5 py-2.5 rounded-full hover:border-white/20 hover:text-white transition-all">
                Skip
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="text-5xl mb-4">🚀</div>
            <div className="font-syne font-extrabold text-2xl tracking-tight mb-2">Posted!</div>
            <p className="font-mono text-sm text-muted2 mb-6">Your win is live in the community feed. Go celebrate with everyone.</p>
            <button onClick={onClose}
              className="bg-lime text-bg font-syne font-extrabold px-8 py-2.5 rounded-full hover:shadow-[0_0_20px_rgba(198,241,53,0.25)] transition-all">
              Back to building →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function EditorLayout() {
  const {
    files, activeFile, language, fontSize,
    updateFile, setActiveFile, setLanguage, addFile,
    isRunning, output, setRunning, setOutput,
  } = useEditorStore()

  const [showKodi,    setShowKodi]    = useState(false) // Kodi is OFF by default — it's a helper, not the focus
  const [showOutput,  setShowOutput]  = useState(false)
  const [showLesson,  setShowLesson]  = useState(true)  // Lesson panel is ON by default
  const [showXPToast, setShowXPToast] = useState(false)
  const [showShare,   setShowShare]   = useState(false)
  const [newFile,     setNewFile]     = useState('')
  const [addingFile,  setAddingFile]  = useState(false)

  const activeFileObj = files.find(f => f.name === activeFile)
  const code = activeFileObj?.content || ''

  const handleCodeChange = useCallback((val: string | undefined) => {
    updateFile(activeFile, val || '')
  }, [activeFile, updateFile])

  const runCode = () => {
    setRunning(true)
    setShowOutput(true)
    setOutput('')
    try {
      const logs: string[] = []
      const orig = console.log
      console.log = (...args) => logs.push(args.map(String).join(' '))
      if (language === 'html') {
        setOutput('__HTML_PREVIEW__')
      } else if (language === 'javascript' || language === 'typescript') {
        // eslint-disable-next-line no-new-func
        new Function(code)()
        setOutput(logs.join('\n') || '✓ Ran successfully — no output')
      } else {
        setOutput(`ℹ️ ${LANGUAGE_NAMES[language] || language} — run in your terminal`)
      }
      console.log = orig
    } catch (e: any) {
      setOutput(`❌ ${e.message}`)
    } finally {
      setRunning(false)
    }
  }

  const markLessonDone = () => {
    setShowXPToast(true)
    setTimeout(() => {
      setShowXPToast(false)
      setShowShare(true)
    }, 2500)
  }

  const createFile = () => {
    if (!newFile.trim()) return
    const name = newFile.includes('.') ? newFile : `${newFile}.js`
    addFile({ name, content: DEFAULT_CODE[language] || '// start here\n', language })
    setNewFile('')
    setAddingFile(false)
  }

  const switchLang = (lang: string) => {
    setLanguage(lang)
    updateFile(activeFile, DEFAULT_CODE[lang] || '')
  }

  return (
    <div className="h-screen bg-bg flex flex-col overflow-hidden">

      {/* ── TOPBAR ─────────────────────────────────────────────────────────── */}
      <div className="h-12 border-b border-white/[0.07] bg-surface flex items-center px-4 gap-3 flex-shrink-0">
        {/* Back to dashboard */}
        <Link href="/dashboard" className="font-syne font-extrabold text-base tracking-tight mr-1 hover:text-lime transition-colors">
          vibe<span className="text-lime">code</span>
        </Link>

        <div className="w-px h-4 bg-white/[0.1]" />

        {/* Language */}
        <select value={language} onChange={e => switchLang(e.target.value)}
          className="bg-white/[0.04] border border-white/[0.07] text-white font-mono text-xs px-3 py-1.5 rounded-lg outline-none hover:border-white/20 cursor-pointer transition-all">
          {LANGUAGES.map(l => <option key={l} value={l} className="bg-surface">{LANGUAGE_NAMES[l] || l}</option>)}
        </select>

        {/* Run */}
        <button onClick={runCode} disabled={isRunning}
          className="flex items-center gap-1.5 bg-lime text-bg font-mono font-bold text-xs px-4 py-1.5 rounded-lg hover:shadow-[0_0_15px_rgba(198,241,53,0.25)] disabled:opacity-50 transition-all">
          {isRunning
            ? <><span className="w-3 h-3 border-2 border-bg border-t-transparent rounded-full animate-spin" /> Running...</>
            : <>▶ Run</>}
        </button>

        <div className="flex-1" />

        {/* Toolbar toggles */}
        <div className="flex items-center gap-2">
          {/* Lesson panel toggle */}
          <button onClick={() => setShowLesson(s => !s)}
            className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all ${showLesson ? 'border-lime/30 bg-lime/10 text-lime' : 'border-white/[0.07] text-muted hover:text-white hover:border-white/20'}`}>
            📋 Lesson
          </button>

          {/* Output toggle */}
          <button onClick={() => setShowOutput(s => !s)}
            className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all ${showOutput ? 'border-lime/30 bg-lime/10 text-lime' : 'border-white/[0.07] text-muted hover:text-white hover:border-white/20'}`}>
            Output
          </button>

          {/* Kodi — clearly secondary, a helper you can summon */}
          <button onClick={() => setShowKodi(s => !s)}
            className={`flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-lg border transition-all ${showKodi ? 'border-lime/30 bg-lime/10 text-lime' : 'border-white/[0.07] text-muted hover:text-white hover:border-white/20'}`}>
            🤖 Ask Kodi
          </button>

          {/* Deploy */}
          <button className="font-mono text-xs px-3 py-1.5 rounded-lg border border-white/[0.07] text-muted hover:text-white hover:border-white/20 transition-all">
            🚀 Deploy
          </button>
        </div>
      </div>

      {/* ── EDITOR BODY ────────────────────────────────────────────────────── */}
      <div className="flex-1 flex overflow-hidden">

        {/* Lesson panel — left side when visible */}
        {showLesson && (
          <div className="w-64 flex-shrink-0 border-r border-white/[0.07] bg-surface flex flex-col overflow-y-auto">
            <div className="p-4 border-b border-white/[0.07]">
              <div className="font-mono text-xs text-lime uppercase tracking-widest mb-1">
                Lesson {CURRENT_LESSON.n}
              </div>
              <div className="font-syne font-extrabold text-base leading-tight">{CURRENT_LESSON.title}</div>
            </div>

            {/* Objective */}
            <div className="p-4 border-b border-white/[0.07]">
              <div className="font-mono text-xs text-muted uppercase tracking-wider mb-2">Objective</div>
              <p className="font-mono text-xs text-muted2 leading-relaxed">{CURRENT_LESSON.objective}</p>
            </div>

            {/* Steps — locked progression */}
            <div className="p-4 border-b border-white/[0.07]">
              <div className="font-mono text-xs text-muted uppercase tracking-wider mb-3">Steps</div>
              <div className="space-y-2.5">
                {CURRENT_LESSON.steps.map((step, i) => (
                  <div key={i} className={`flex items-start gap-2.5 ${step.done ? 'opacity-60' : ''}`}>
                    <div className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs mt-0.5 ${
                      step.done ? 'bg-lime text-bg' : 'bg-white/[0.06] border border-white/[0.15] text-muted'
                    }`}>
                      {step.done ? '✓' : i + 1}
                    </div>
                    <div className={`font-mono text-xs leading-relaxed ${step.done ? 'line-through text-muted' : 'text-muted2'}`}>
                      {step.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hint */}
            <div className="p-4 border-b border-white/[0.07]">
              <div className="font-mono text-xs text-muted uppercase tracking-wider mb-2">💡 Hint</div>
              <p className="font-mono text-xs text-muted2 leading-relaxed">{CURRENT_LESSON.hint}</p>
              <button onClick={() => setShowKodi(true)}
                className="mt-3 font-mono text-xs text-lime hover:underline">
                Ask Kodi for more help →
              </button>
            </div>

            {/* XP + complete button */}
            <div className="p-4 mt-auto">
              <div className="font-mono text-xs text-muted text-center mb-3">+{CURRENT_LESSON.xp} XP on completion</div>
              <button onClick={markLessonDone}
                className="w-full bg-lime text-bg font-syne font-extrabold py-2.5 rounded-xl hover:shadow-[0_0_20px_rgba(198,241,53,0.25)] transition-all">
                Mark as done ✓
              </button>
            </div>
          </div>
        )}

        {/* File tree */}
        <div className="w-40 flex-shrink-0 border-r border-white/[0.07] bg-surface/80 flex flex-col">
          <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.07]">
            <span className="font-mono text-xs text-muted uppercase tracking-widest">Files</span>
            <button onClick={() => setAddingFile(s => !s)} className="text-muted hover:text-lime transition-colors font-mono text-sm">+</button>
          </div>
          {addingFile && (
            <div className="px-2 py-1.5 border-b border-white/[0.07]">
              <input autoFocus value={newFile} onChange={e => setNewFile(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') createFile(); if (e.key === 'Escape') setAddingFile(false) }}
                placeholder="file.js"
                className="w-full bg-white/[0.06] border border-lime/30 rounded px-2 py-1 font-mono text-xs text-white outline-none placeholder:text-muted" />
            </div>
          )}
          <div className="flex-1 overflow-y-auto py-1">
            {files.map(f => (
              <button key={f.name} onClick={() => setActiveFile(f.name)}
                className={`w-full text-left px-3 py-1.5 font-mono text-xs flex items-center gap-2 transition-all ${
                  activeFile === f.name
                    ? 'bg-lime/10 text-lime border-r-2 border-lime'
                    : 'text-muted hover:text-white hover:bg-white/[0.04]'
                }`}>
                <span className="truncate">{f.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Editor + Output */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Tabs row */}
          <div className="flex border-b border-white/[0.07] bg-surface/50 overflow-x-auto flex-shrink-0">
            {files.map(f => (
              <button key={f.name} onClick={() => setActiveFile(f.name)}
                className={`flex items-center px-4 py-2 font-mono text-xs border-r border-white/[0.07] whitespace-nowrap flex-shrink-0 transition-all ${
                  activeFile === f.name
                    ? 'bg-bg text-white border-b-2 border-b-lime'
                    : 'text-muted hover:text-white hover:bg-white/[0.03]'
                }`}>
                {f.name}
              </button>
            ))}
          </div>

          {/* Monaco */}
          <div className={`overflow-hidden ${showOutput ? 'flex-[3]' : 'flex-1'}`}>
            <MonacoEditor
              height="100%"
              language={activeFileObj?.language || language}
              value={code}
              onChange={handleCodeChange}
              theme="vs-dark"
              options={{
                fontSize,
                fontFamily: "'DM Mono', 'Fira Code', monospace",
                fontLigatures: true,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                lineNumbers: 'on',
                renderLineHighlight: 'line',
                bracketPairColorization: { enabled: true },
                autoClosingBrackets: 'always',
                autoClosingQuotes: 'always',
                tabSize: 2,
                wordWrap: 'on',
                padding: { top: 16, bottom: 16 },
                cursorBlinking: 'smooth',
                smoothScrolling: true,
                contextmenu: false,
              }}
            />
          </div>

          {/* Output panel */}
          {showOutput && (
            <div className="flex-[2] border-t border-white/[0.07] bg-surface/80 flex flex-col min-h-0">
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.07] flex-shrink-0">
                <span className="font-mono text-xs text-muted uppercase tracking-widest">Output</span>
                <button onClick={() => { setOutput(''); setShowOutput(false) }} className="font-mono text-xs text-muted hover:text-white transition-colors">✕ Clear</button>
              </div>
              <div className="flex-1 overflow-auto p-4">
                {output === '__HTML_PREVIEW__' ? (
                  <iframe srcDoc={code} className="w-full h-full rounded-lg border border-white/[0.07]" title="Preview" sandbox="allow-scripts" />
                ) : (
                  <pre className={`font-mono text-sm leading-relaxed whitespace-pre-wrap ${output.startsWith('❌') ? 'text-pink-vc' : output ? 'text-lime' : 'text-muted'}`}>
                    {output || 'Run your code to see output here...'}
                  </pre>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Kodi — on the right, hidden by default, clearly a helper tool */}
        {showKodi && <KodiPanel width={320} />}
      </div>

      {/* ── XP TOAST ─────────────────────────────────────────────────────── */}
      {showXPToast && <XPToast xp={CURRENT_LESSON.xp} onClose={() => setShowXPToast(false)} />}

      {/* ── SHARE MODAL (learn → build → share flow) ─────────────────────── */}
      {showShare && <ShareModal projectName="todo-app" onClose={() => setShowShare(false)} />}
    </div>
  )
}
