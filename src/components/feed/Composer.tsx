'use client';

import { useState, useRef } from 'react';
import { useCommunityStore } from '@/store/community';
import { cn } from '@/lib/utils';
import { 
  CodeIcon, 
  ImageIcon, 
  SendIcon, 
  XIcon,
  Loader2Icon
} from 'lucide-react';

type PostType = 'win' | 'question' | 'build' | 'knowledge_share';

export function Composer() {
  const [type, setType] = useState<PostType>('win');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [codeSnippet, setCodeSnippet] = useState('');
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const addPost = useCommunityStore(s => s.addPost);
  const currentUser = useCommunityStore(s => s.currentUser);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!content.trim()) return;
    
    setIsSubmitting(true);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const tagList = tags.split(',').map(t => t.trim()).filter(Boolean);
    
    addPost({
      type,
      title: title.trim() || undefined,
      content: content.trim(),
      tags: tagList,
      language: detectLanguage(content),
      imageUrl: image || undefined,
      codeSnippet: codeSnippet || undefined,
    });
    
    // Reset form
    setTitle('');
    setContent('');
    setTags('');
    setImage(null);
    setCodeSnippet('');
    setShowCodeInput(false);
    setIsSubmitting(false);
  };

  const detectLanguage = (text: string): string => {
    const lower = text.toLowerCase();
    if (lower.includes('react') || lower.includes('jsx')) return 'react';
    if (lower.includes('typescript') || lower.includes('ts')) return 'typescript';
    if (lower.includes('rust') || lower.includes('cargo')) return 'rust';
    if (lower.includes('go ') || lower.includes('golang')) return 'go';
    if (lower.includes('python')) return 'python';
    return 'javascript';
  };

  const placeholders = {
    win: "I just shipped... (share your win, big or small)",
    question: "I'm stuck on... (describe your problem)",
    build: "I built... (share your project)",
    knowledge_share: "Here's what I learned about... (teach something)",
  };

  const typeLabels = {
    win: { label: 'Win', emoji: '🎉', color: 'bg-lime text-bg' },
    question: { label: 'Question', emoji: '❓', color: 'bg-blue-vc text-white' },
    build: { label: 'Build', emoji: '🚀', color: 'bg-pink-vc text-white' },
    knowledge_share: { label: 'Share', emoji: '💡', color: 'bg-amber-500 text-white' },
  };

  if (!currentUser) return null;

  return (
    <div className="bg-surface rounded-xl p-5 border border-white/5 mb-6">
      {/* Type Selector */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {(Object.keys(typeLabels) as PostType[]).map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap',
              type === t 
                ? typeLabels[t].color
                : 'bg-white/5 text-muted hover:bg-white/10'
            )}
          >
            <span>{typeLabels[t].emoji}</span>
            <span className="capitalize">{typeLabels[t].label}</span>
          </button>
        ))}
      </div>

      {/* Title (optional for wins, required for others) */}
      {type !== 'win' && (
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={
            type === 'question' ? "What's your question?" :
            type === 'build' ? "What did you build?" :
            "What are you sharing?"
          }
          className="w-full bg-transparent text-lg font-semibold mb-3 placeholder:text-muted focus:outline-none"
        />
      )}

      {/* Content */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={placeholders[type]}
        rows={4}
        className="w-full bg-transparent resize-none placeholder:text-muted focus:outline-none text-white/90"
      />

      {/* Code Snippet */}
      {showCodeInput && (
        <div className="mt-3 bg-bg rounded-lg p-3 border border-white/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted">Code snippet</span>
            <button 
              onClick={() => setShowCodeInput(false)}
              className="text-muted hover:text-white"
            >
              <XIcon size={14} />
            </button>
          </div>
          <textarea
            value={codeSnippet}
            onChange={(e) => setCodeSnippet(e.target.value)}
            placeholder="Paste your code here..."
            rows={4}
            className="w-full bg-transparent text-sm font-mono text-lime resize-none focus:outline-none"
          />
        </div>
      )}

      {/* Image Preview */}
      {image && (
        <div className="mt-3 relative inline-block">
          <img src={image} alt="Preview" className="max-h-48 rounded-lg" />
          <button
            onClick={() => setImage(null)}
            className="absolute -top-2 -right-2 bg-pink-vc text-white rounded-full p-1"
          >
            <XIcon size={14} />
          </button>
        </div>
      )}

      {/* Tags Input */}
      <div className="mt-3">
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Add tags: rust, webdev, career (comma separated)"
          className="w-full bg-transparent text-sm placeholder:text-muted2 focus:outline-none"
        />
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
        <div className="flex gap-2">
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 hover:bg-white/5 rounded-lg text-muted transition-colors"
            title="Attach image"
          >
            <ImageIcon size={20} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
          
          <button 
            type="button"
            onClick={() => setShowCodeInput(!showCodeInput)}
            className={cn(
              "p-2 hover:bg-white/5 rounded-lg transition-colors",
              showCodeInput ? 'text-lime' : 'text-muted'
            )}
            title="Attach code"
          >
            <CodeIcon size={20} />
          </button>
        </div>
        
        <button
          onClick={handleSubmit}
          disabled={!content.trim() || isSubmitting}
          className={cn(
            'flex items-center gap-2 px-6 py-2 rounded-lg font-semibold transition-all',
            !content.trim() || isSubmitting
              ? 'bg-white/10 text-muted cursor-not-allowed'
              : typeLabels[type].color + ' hover:opacity-90'
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2Icon size={18} className="animate-spin" />
              Posting...
            </>
          ) : (
            <>
              <SendIcon size={18} />
              Post
            </>
          )}
        </button>
      </div>
    </div>
  );
}