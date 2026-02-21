'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/store';
import { VibeMeter } from '@/components/editor/VibeMeter';
import { useVibeTracking } from '@/hooks/useVibeTracking';
import { getVibeResponse } from '@/lib/vibeDetector';
import { TypingVisualizer } from '@/components/editor/TypingVisualizer';
import { VibeHistory } from '@/components/editor/VibeHistory';
import { HumanHelpModal } from '@/components/editor/HumanHelpModal';
import { cn } from '@/lib/utils';
import { 
  MenuIcon, 
  PlayIcon, 
  MessageSquareIcon, 
  MoonIcon,
  SunIcon,
  Maximize2Icon,
  Minimize2Icon,
  XIcon,
  FileCodeIcon,
  FileTypeIcon,
  FileJsonIcon,
  FileTextIcon,
  LayoutIcon,
  TerminalIcon,
  EyeIcon,
  UsersIcon,
  BarChart3Icon
} from 'lucide-react';
import Editor from '@monaco-editor/react';

// Types
interface File {
  id: string;
  name: string;
  language: string;
  content: string;
}

// File icon mapping
const getFileIcon = (filename: string) => {
  const ext = filename.split('.').pop()?.toLowerCase();
  const icons: Record<string, JSX.Element> = {
    js: <FileCodeIcon size={16} className="text-yellow-400" />,
    ts: <FileCodeIcon size={16} className="text-blue-400" />,
    jsx: <FileCodeIcon size={16} className="text-cyan-400" />,
    tsx: <FileCodeIcon size={16} className="text-blue-400" />,
    html: <FileTypeIcon size={16} className="text-orange-400" />,
    css: <FileTypeIcon size={16} className="text-blue-300" />,
    json: <FileJsonIcon size={16} className="text-green-400" />,
    py: <FileCodeIcon size={16} className="text-blue-500" />,
    rs: <FileCodeIcon size={16} className="text-orange-500" />,
    go: <FileCodeIcon size={16} className="text-cyan-500" />,
  };
  return icons[ext || ''] || <FileTextIcon size={16} className="text-gray-400" />;
};

const DEFAULT_FILES: File[] = [
  { 
    id: '1', 
    name: 'index.html', 
    language: 'html', 
    content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My App</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <h1>Hello, World!</h1>
    <p>Start editing to see changes.</p>
  </div>
  <script src="script.js"></script>
</body>
</html>` 
  },
  { 
    id: '2', 
    name: 'style.css', 
    language: 'css', 
    content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  background: white;
  padding: 3rem;
  border-radius: 1rem;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  text-align: center;
}

h1 {
  color: #333;
  margin-bottom: 1rem;
  font-size: 2.5rem;
}

p {
  color: #666;
  font-size: 1.125rem;
}` 
  },
  { 
    id: '3', 
    name: 'script.js', 
    language: 'javascript', 
    content: `// Welcome to VibeCode!
console.log('Hello from VibeCode!');

// Try editing this file and click Run
document.querySelector('h1').addEventListener('click', () => {
  alert('You clicked the heading!');
});` 
  },
];

const LANGUAGES = [
  { id: 'javascript', name: 'JavaScript' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'html', name: 'HTML' },
  { id: 'css', name: 'CSS' },
  { id: 'python', name: 'Python' },
  { id: 'rust', name: 'Rust' },
  { id: 'go', name: 'Go' },
];

export default function EditorLayout() {
  const router = useRouter();
  const { xp, addXP } = useUserStore();
  
  // File management
  const [files, setFiles] = useState<File[]>(DEFAULT_FILES);
  const [activeFileId, setActiveFileId] = useState<string>('1');
  const [showSidebar, setShowSidebar] = useState(true);
  
  // Editor settings
  const [theme, setTheme] = useState<'vs-dark' | 'light'>('vs-dark');
  const [fontSize, setFontSize] = useState(14);
  const [wordWrap, setWordWrap] = useState(true);
  
  // Layout
  const [showPreview, setShowPreview] = useState(true);
  const [showOutput, setShowOutput] = useState(false);
  const [showKodi, setShowKodi] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Output
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  
  // Vibe Check
  const { currentVibe, sessionDuration, stuckDuration, history, recordKeystroke } = useVibeTracking();
  const [showVibeMessage, setShowVibeMessage] = useState(false);
  const [vibeMessage, setVibeMessage] = useState('');
  const [showVibePanel, setShowVibePanel] = useState(false);
  const [showHumanHelp, setShowHumanHelp] = useState(false);
  const [keystrokeCount, setKeystrokeCount] = useState(0);
  
  // Kodi
  const [kodiMessage, setKodiMessage] = useState('');
  const [kodiInput, setKodiInput] = useState('');
  
  // Track previous content for backspace detection
  const prevContentRef = useRef<string>(DEFAULT_FILES[0].content);
  
  // Refs
  const previewRef = useRef<HTMLIFrameElement>(null);
  
  const activeFile = files.find(f => f.id === activeFileId) || files[0];
  
  // Show vibe messages
  useEffect(() => {
    if (currentVibe !== 'thinking' && currentVibe !== 'flow') {
      const msg = getVibeResponse(currentVibe);
      setVibeMessage(msg);
      setShowVibeMessage(true);
      const timer = setTimeout(() => setShowVibeMessage(false), 6000);
      return () => clearTimeout(timer);
    }
  }, [currentVibe]);
  
  // Update preview when files change
  useEffect(() => {
    if (activeFile.language === 'html' && previewRef.current) {
      const htmlFile = files.find(f => f.name === 'index.html');
      if (htmlFile) {
        previewRef.current.srcdoc = htmlFile.content;
      }
    }
  }, [files, activeFile]);
  
  // Handle fullscreen change from browser
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);
  
  // Auto-show human help when stuck too long
  useEffect(() => {
    if (stuckDuration > 10 && !showHumanHelp && (currentVibe === 'stuck' || currentVibe === 'frustrated')) {
      setShowHumanHelp(true);
    }
  }, [stuckDuration, showHumanHelp, currentVibe]);
  
  const handleCodeChange = (value: string | undefined) => {
    if (!value) return;
    
    // Detect backspace
    const isBackspace = value.length < prevContentRef.current.length;
    
    // Update file content
    setFiles(prev => prev.map(f => 
      f.id === activeFileId ? { ...f, content: value } : f
    ));
    
    // Track for vibe detection
    recordKeystroke(isBackspace, false);
    setKeystrokeCount(prev => prev + 1);
    
    // Update ref
    prevContentRef.current = value;
  };
  
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log('Fullscreen not supported');
      });
    } else {
      document.exitFullscreen();
    }
  };
  
  const runCode = () => {
    setShowOutput(true);
    setConsoleLogs([]);
    
    if (activeFile.language === 'javascript') {
      try {
        const logs: string[] = [];
        const mockConsole = {
          log: (...args: any[]) => {
            const msg = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
            logs.push(msg);
            setConsoleLogs(prev => [...prev, msg]);
          },
          error: (...args: any[]) => {
            const msg = `[Error] ${args.join(' ')}`;
            logs.push(msg);
            setConsoleLogs(prev => [...prev, msg]);
          },
          warn: (...args: any[]) => {
            const msg = `[Warn] ${args.join(' ')}`;
            logs.push(msg);
            setConsoleLogs(prev => [...prev, msg]);
          },
        };
        
        // eslint-disable-next-line no-new-func
        const fn = new Function('console', activeFile.content);
        fn(mockConsole);
        
        addXP(5);
      } catch (err: any) {
        setConsoleLogs(prev => [...prev, `✗ Error: ${err.message}`]);
      }
    } else {
      setConsoleLogs([`✓ ${activeFile.language.toUpperCase()} file validated`]);
    }
  };
  
  const addNewFile = () => {
    const name = prompt('File name (e.g., app.js):');
    if (name) {
      const id = Date.now().toString();
      const ext = name.split('.').pop() || 'txt';
      const langMap: Record<string, string> = {
        js: 'javascript', ts: 'typescript', jsx: 'javascript', tsx: 'typescript',
        html: 'html', css: 'css', json: 'json', py: 'python', rs: 'rust', go: 'go',
      };
      const newFile = { 
        id, 
        name, 
        language: langMap[ext] || 'plaintext', 
        content: '' 
      };
      setFiles([...files, newFile]);
      setActiveFileId(id);
      prevContentRef.current = '';
    }
  };
  
  const deleteFile = (id: string) => {
    if (files.length <= 1) return;
    const newFiles = files.filter(f => f.id !== id);
    setFiles(newFiles);
    if (activeFileId === id) {
      setActiveFileId(newFiles[0].id);
      prevContentRef.current = newFiles[0].content;
    }
  };
  
  // Update prevContentRef when switching files
  useEffect(() => {
    prevContentRef.current = activeFile.content;
  }, [activeFileId, activeFile.content]);
  
  return (
    <div className={cn(
      "flex flex-col bg-[#0d0d0d] overflow-hidden",
      isFullscreen ? "fixed inset-0 z-50" : "h-screen"
    )}>
      
      {/* Header */}
      <header className="h-12 bg-[#1a1a1a] border-b border-white/5 flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => router.push('/dashboard')}
            className="font-syne font-bold text-lg hover:text-lime transition-colors"
          >
            vibe<span className="text-lime">code</span>
          </button>
          
          <div className="h-5 w-px bg-white/10 mx-1" />
          
          <button 
            onClick={() => setShowSidebar(!showSidebar)}
            className={cn(
              "p-2 rounded-lg transition-colors",
              showSidebar ? "bg-white/10 text-white" : "text-muted hover:bg-white/5"
            )}
            title="Toggle sidebar"
          >
            <MenuIcon size={18} />
          </button>
          
          <span className="font-mono text-sm text-muted px-2">
            {activeFile.name}
          </span>
          
          {activeFile.language && (
            <span className="text-xs px-2 py-0.5 bg-white/5 rounded text-muted2">
              {activeFile.language}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {/* Typing Visualizer */}
          <TypingVisualizer keystrokeCount={keystrokeCount} currentVibe={currentVibe} />
          
          {/* Vibe History Toggle */}
          <button
            onClick={() => setShowVibePanel(!showVibePanel)}
            className={cn(
              "p-2 rounded-lg transition-colors",
              showVibePanel ? "bg-lime/20 text-lime" : "text-muted hover:bg-white/5"
            )}
            title="Vibe history"
          >
            <BarChart3Icon size={18} />
          </button>
          
          {/* Vibe Meter with actions */}
          <VibeMeter 
            currentVibe={currentVibe} 
            sessionDuration={sessionDuration}
            onAction={(prompt) => {
              setShowKodi(true);
              setKodiMessage(prompt);
            }}
          />
          
          {/* Human Help Button (shows when stuck) */}
          {(currentVibe === 'stuck' || currentVibe === 'frustrated') && (
            <button
              onClick={() => setShowHumanHelp(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-pink-vc/20 text-pink-vc text-sm font-medium animate-pulse"
            >
              <UsersIcon size={16} />
              <span className="hidden sm:inline">Get help</span>
            </button>
          )}
          
          <div className="h-5 w-px bg-white/10 mx-1" />
          
          {/* Preview Toggle */}
          <button
            onClick={() => setShowPreview(!showPreview)}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
              showPreview ? "bg-lime/10 text-lime" : "text-muted hover:bg-white/5"
            )}
          >
            <EyeIcon size={16} />
            <span className="hidden sm:inline">Preview</span>
          </button>
          
          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === 'vs-dark' ? 'light' : 'vs-dark')}
            className="p-2 text-muted hover:bg-white/5 rounded-lg transition-colors"
            title="Toggle theme"
          >
            {theme === 'vs-dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>
          
          {/* Run Button */}
          <button
            onClick={runCode}
            className="flex items-center gap-2 bg-lime text-[#0d0d0d] px-4 py-1.5 rounded-lg font-semibold text-sm hover:shadow-[0_0_20px_rgba(198,241,53,0.4)] transition-all active:scale-95"
          >
            <PlayIcon size={16} fill="currentColor" />
            <span>Run</span>
          </button>
          
          {/* Kodi Toggle */}
          <button
            onClick={() => setShowKodi(!showKodi)}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
              showKodi ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "text-muted hover:bg-white/5"
            )}
          >
            <MessageSquareIcon size={16} />
            <span className="hidden sm:inline">Kodi</span>
          </button>
          
          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="p-2 text-muted hover:bg-white/5 rounded-lg transition-colors"
            title="Fullscreen"
          >
            {isFullscreen ? <Minimize2Icon size={18} /> : <Maximize2Icon size={18} />}
          </button>
        </div>
      </header>
      
      {/* Vibe Toast */}
      {showVibeMessage && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-2">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-xl px-5 py-3 shadow-2xl flex items-center gap-3 max-w-md">
            <span className="text-2xl">
              {currentVibe === 'frustrated' && '💙'}
              {currentVibe === 'stuck' && '🤝'}
              {currentVibe === 'breakthrough' && '🎉'}
              {currentVibe === 'tired' && '☕'}
            </span>
            <p className="text-sm text-white/90">{vibeMessage}</p>
            <button 
              onClick={() => setShowVibeMessage(false)}
              className="ml-2 text-muted hover:text-white"
            >
              <XIcon size={16} />
            </button>
          </div>
        </div>
      )}
      
      {/* Vibe History Panel */}
      {showVibePanel && (
        <div className="absolute top-14 right-4 w-80 bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-2xl p-4 z-50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm">Your Coding Session</h3>
            <button onClick={() => setShowVibePanel(false)}>
              <XIcon size={16} className="text-muted" />
            </button>
          </div>
          <VibeHistory history={history} />
        </div>
      )}
      
      {/* Human Help Modal */}
      <HumanHelpModal
        isOpen={showHumanHelp}
        onClose={() => setShowHumanHelp(false)}
        currentVibe={currentVibe}
        stuckDuration={stuckDuration}
      />
      
      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar */}
        {showSidebar && (
          <aside className="w-64 bg-[#141414] border-r border-white/5 flex flex-col">
            <div className="p-3 border-b border-white/5 flex items-center justify-between">
              <span className="font-semibold text-sm text-white/90">Explorer</span>
              <div className="flex gap-1">
                <button 
                  onClick={addNewFile}
                  className="p-1.5 hover:bg-white/5 rounded text-muted hover:text-white transition-colors"
                  title="New file"
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto py-2">
              {files.map(file => (
                <div
                  key={file.id}
                  className={cn(
                    "group flex items-center gap-2 px-3 py-2 mx-2 rounded-lg text-sm cursor-pointer transition-all",
                    activeFileId === file.id
                      ? "bg-white/10 text-white"
                      : "text-muted hover:bg-white/5 hover:text-white/80"
                  )}
                  onClick={() => setActiveFileId(file.id)}
                >
                  {getFileIcon(file.name)}
                  <span className="flex-1 truncate font-mono text-xs">{file.name}</span>
                  
                  {activeFileId === file.id && files.length > 1 && (
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteFile(file.id); }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded text-red-400 transition-all"
                    >
                      <XIcon size={12} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            {/* Settings */}
            <div className="p-3 border-t border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted">Font size</span>
                <input
                  type="range"
                  min="12"
                  max="20"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-20 accent-lime"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted">Word wrap</span>
                <button
                  onClick={() => setWordWrap(!wordWrap)}
                  className={cn(
                    "w-10 h-5 rounded-full transition-colors relative",
                    wordWrap ? "bg-lime" : "bg-white/20"
                  )}
                >
                  <div className={cn(
                    "absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all",
                    wordWrap ? "left-5" : "left-0.5"
                  )} />
                </button>
              </div>
            </div>
          </aside>
        )}
        
        {/* Editor Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Tabs */}
          <div className="flex bg-[#1a1a1a] border-b border-white/5 overflow-x-auto">
            {files.map(file => (
              <button
                key={file.id}
                onClick={() => setActiveFileId(file.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 text-sm border-r border-white/5 min-w-fit transition-colors",
                  activeFileId === file.id
                    ? "bg-[#0d0d0d] text-white border-t-2 border-t-lime"
                    : "text-muted hover:bg-white/5 hover:text-white/80"
                )}
              >
                {getFileIcon(file.name)}
                <span className="font-mono text-xs">{file.name}</span>
              </button>
            ))}
          </div>
          
          {/* Editor + Preview Split */}
          <div className="flex-1 flex overflow-hidden">
            {/* Code Editor */}
            <div className={cn(
              "flex-1 min-w-0",
              showPreview && activeFile.language === 'html' && "flex-[0.6]"
            )}>
              <Editor
                height="100%"
                language={activeFile.language}
                value={activeFile.content}
                theme={theme}
                onChange={handleCodeChange}
                options={{
                  fontSize,
                  wordWrap: wordWrap ? 'on' : 'off',
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 16, bottom: 16 },
                  lineNumbers: 'on',
                  renderLineHighlight: 'all',
                  selectOnLineNumbers: true,
                  cursorBlinking: 'smooth',
                  cursorSmoothCaretAnimation: 'on',
                  smoothScrolling: true,
                }}
              />
            </div>
            
            {/* Live Preview */}
            {showPreview && activeFile.language === 'html' && (
              <div className="flex-[0.4] border-l border-white/5 bg-white flex flex-col">
                <div className="px-3 py-2 bg-[#1a1a1a] border-b border-white/5 flex items-center justify-between">
                  <span className="text-xs text-muted flex items-center gap-2">
                    <EyeIcon size={14} />
                    Live Preview
                  </span>
                  <button 
                    onClick={() => setShowPreview(false)}
                    className="text-muted hover:text-white"
                  >
                    <XIcon size={14} />
                  </button>
                </div>
                <iframe
                  ref={previewRef}
                  className="flex-1 w-full bg-white"
                  sandbox="allow-scripts"
                  title="preview"
                />
              </div>
            )}
          </div>
          
          {/* Output Panel */}
          {showOutput && (
            <div className="h-48 border-t border-white/5 bg-[#0d0d0d] flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-[#141414]">
                <div className="flex items-center gap-2">
                  <TerminalIcon size={16} className="text-lime" />
                  <span className="font-semibold text-sm">Console</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setConsoleLogs([])}
                    className="text-xs text-muted hover:text-white px-2 py-1 rounded hover:bg-white/5"
                  >
                    Clear
                  </button>
                  <button 
                    onClick={() => setShowOutput(false)}
                    className="text-muted hover:text-white"
                  >
                    <XIcon size={16} />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-auto p-4 font-mono text-sm">
                {consoleLogs.length === 0 ? (
                  <span className="text-muted italic">No output yet. Click Run to execute your code.</span>
                ) : (
                  consoleLogs.map((log, i) => (
                    <div key={i} className={cn(
                      "mb-1",
                      log.startsWith('✗') ? "text-red-400" : 
                      log.startsWith('[Error]') ? "text-red-400" :
                      log.startsWith('[Warn]') ? "text-yellow-400" :
                      "text-lime"
                    )}>
                      <span className="text-muted mr-2">{i + 1}:</span>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
        
        {/* Kodi Panel */}
        {showKodi && (
          <aside className="w-80 bg-[#141414] border-l border-white/5 flex flex-col">
            <div className="p-4 border-b border-white/5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-lg">
                  🤖
                </div>
                <div>
                  <h3 className="font-bold text-sm">Kodi</h3>
                  <p className="text-xs text-muted flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    Online
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted2 leading-relaxed">
                {currentVibe === 'frustrated' ? "I can tell this is tough. I'm here to help." :
                 currentVibe === 'flow' ? "You're in the zone! I'll stay quiet." :
                 currentVibe === 'stuck' ? "Take a breath. Want a hint?" :
                 "Ask me anything about your code."}
              </p>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Context-aware welcome */}
              <div className="bg-white/5 rounded-xl p-3">
                <p className="text-sm text-white/90">
                  Hey! I'm Kodi. I see you're working on <span className="text-lime">{activeFile.language}</span>.
                </p>
                {currentVibe !== 'thinking' && (
                  <p className="text-xs text-blue-400 mt-2">
                    Vibe check: You seem <span className="font-semibold capitalize">{currentVibe}</span>.
                  </p>
                )}
              </div>
              
              {/* Show selected action */}
              {kodiMessage && (
                <div className="bg-lime/10 border border-lime/20 rounded-xl p-3 animate-in fade-in">
                  <p className="text-xs text-lime font-semibold mb-1">You asked for:</p>
                  <p className="text-sm text-white/90">{kodiMessage}</p>
                  <p className="text-xs text-muted mt-2 italic">
                    (AI response here when you have credits)
                  </p>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-white/5">
              <input
                type="text"
                value={kodiInput}
                onChange={(e) => setKodiInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && kodiInput.trim()) {
                    setKodiMessage(kodiInput);
                    setKodiInput('');
                  }
                }}
                placeholder="Or type your own question..."
                className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-muted focus:outline-none focus:border-lime/50 transition-colors"
              />
            </div>
          </aside>
        )}
      </div>
      
      {/* Status Bar */}
      <footer className="h-7 bg-[#007acc] text-white flex items-center justify-between px-3 text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <LayoutIcon size={12} />
            {activeFile.language.toUpperCase()}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-white rounded-full" />
            Ready
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span>Ln 12, Col 34</span>
          <span>UTF-8</span>
          <span className="flex items-center gap-1.5">
            <span className="text-lime">⚡</span>
            {xp} XP
          </span>
          <span>{sessionDuration}m</span>
        </div>
      </footer>
    </div>
  );
}