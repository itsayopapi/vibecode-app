'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { 
  XIcon, 
  CoffeeIcon, 
  LightbulbIcon, 
  MessageCircleIcon, 
  ZapIcon, 
  PauseIcon,
  HelpCircleIcon,
  RocketIcon
} from 'lucide-react';
import type { VibeState } from '@/lib/vibeDetector';

interface VibeMeterProps {
  currentVibe: VibeState;
  sessionDuration: number;
  onAction: (action: string) => void;
}

const vibeConfig: Record<VibeState, { 
  emoji: string; 
  label: string; 
  color: string; 
  bg: string;
  description: string;
  actions: { id: string; label: string; icon: JSX.Element; prompt: string }[];
}> = {
  flow: { 
    emoji: '🚀', 
    label: 'Flow', 
    color: 'text-lime', 
    bg: 'bg-lime/20',
    description: "You're crushing it! Don't let me interrupt.",
    actions: [
      { id: 'challenge', label: 'Challenge me', icon: <RocketIcon size={14} />, prompt: "Give me a harder challenge" },
      { id: 'review', label: 'Review my code', icon: <MessageCircleIcon size={14} />, prompt: "Review my code for best practices" },
    ]
  },
  thinking: { 
    emoji: '🤔', 
    label: 'Thinking', 
    color: 'text-blue-vc', 
    bg: 'bg-blue-vc/20',
    description: "Taking your time. Good thinking takes space.",
    actions: [
      { id: 'hint', label: 'Small hint', icon: <LightbulbIcon size={14} />, prompt: "Give me a small hint" },
      { id: 'explain', label: 'Explain concept', icon: <MessageCircleIcon size={14} />, prompt: "Explain this concept differently" },
    ]
  },
  frustrated: { 
    emoji: '😤', 
    label: 'Frustrated', 
    color: 'text-pink-vc', 
    bg: 'bg-pink-vc/20',
    description: "I can feel the frustration. Let's fix this together.",
    actions: [
      { id: 'break', label: 'Take a break', icon: <CoffeeIcon size={14} />, prompt: "I need a 5-minute break suggestion" },
      { id: 'simplify', label: 'Simplify this', icon: <ZapIcon size={14} />, prompt: "Break this down into simpler steps" },
      { id: 'solution', label: 'Show solution', icon: <LightbulbIcon size={14} />, prompt: "Show me the solution with explanation" },
    ]
  },
  stuck: { 
    emoji: '😵', 
    label: 'Stuck', 
    color: 'text-amber-400', 
    bg: 'bg-amber-400/20',
    description: "You've been here a while. Let's get unstuck.",
    actions: [
      { id: 'hint', label: 'Give me a hint', icon: <LightbulbIcon size={14} />, prompt: "Give me a hint to get unstuck" },
      { id: 'pair', label: 'Pair program', icon: <MessageCircleIcon size={14} />, prompt: "Let's pair program through this" },
      { id: 'docs', label: 'Relevant docs', icon: <HelpCircleIcon size={14} />, prompt: "Show me relevant documentation" },
    ]
  },
  breakthrough: { 
    emoji: '✨', 
    label: 'Breakthrough!', 
    color: 'text-yellow-400', 
    bg: 'bg-yellow-400/20',
    description: "That moment of clarity! Let's celebrate and reinforce.",
    actions: [
      { id: 'celebrate', label: 'Celebrate!', icon: <RocketIcon size={14} />, prompt: "Celebrate this win with me" },
      { id: 'next', label: "What's next?", icon: <ZapIcon size={14} />, prompt: "What should I learn next?" },
      { id: 'share', label: 'Share win', icon: <MessageCircleIcon size={14} />, prompt: "Help me write a post about this breakthrough" },
    ]
  },
  tired: { 
    emoji: '💤', 
    label: 'Tired', 
    color: 'text-purple-400', 
    bg: 'bg-purple-400/20',
    description: "Your brain needs rest. Coding tired = bugs.",
    actions: [
      { id: 'break', label: 'Take a break', icon: <CoffeeIcon size={14} />, prompt: "Suggest a coding break routine" },
      { id: 'save', label: 'Save & rest', icon: <PauseIcon size={14} />, prompt: "Remind me what to do when I come back" },
      { id: 'motivate', label: 'Motivate me', icon: <ZapIcon size={14} />, prompt: "Give me motivation to push through or rest" },
    ]
  },
  confident: { 
    emoji: '💪', 
    label: 'Confident', 
    color: 'text-green-400', 
    bg: 'bg-green-400/20',
    description: "You're getting this! Ready to level up?",
    actions: [
      { id: 'challenge', label: 'Harder challenge', icon: <RocketIcon size={14} />, prompt: "Give me a harder challenge" },
      { id: 'edge', label: 'Edge cases', icon: <HelpCircleIcon size={14} />, prompt: "What edge cases should I consider?" },
      { id: 'teach', label: 'Teach this', icon: <MessageCircleIcon size={14} />, prompt: "Help me explain this to someone else" },
    ]
  },
};

export function VibeMeter({ currentVibe, sessionDuration, onAction }: VibeMeterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const config = vibeConfig[currentVibe];
  
  const showBreakWarning = sessionDuration > 45 && currentVibe !== 'breakthrough';
  
  return (
    <div className="relative">
      {/* Main Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all hover:scale-105",
          config.bg,
          config.color,
          "border-white/10 hover:border-white/20",
          isOpen && "ring-2 ring-white/20"
        )}
      >
        <span className="text-lg">{config.emoji}</span>
        <span className="text-sm font-medium hidden sm:block">{config.label}</span>
        {showBreakWarning && (
          <span className="w-2 h-2 bg-pink-vc rounded-full animate-pulse ml-1" />
        )}
      </button>
      
      {/* Interactive Panel */}
      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
          {/* Header */}
          <div className={cn("p-4 border-b border-white/5", config.bg)}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{config.emoji}</span>
                <div>
                  <h3 className={cn("font-bold text-sm", config.color)}>{config.label}</h3>
                  <p className="text-xs text-white/70">Session: {sessionDuration}m</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded-lg transition-colors"
              >
                <XIcon size={16} className="text-white/70" />
              </button>
            </div>
            <p className="text-sm text-white/90 mt-3 leading-relaxed">
              {config.description}
            </p>
          </div>
          
          {/* Interactive Actions */}
          <div className="p-3 space-y-2">
            <p className="text-xs text-muted uppercase tracking-wider font-semibold px-2">
              What would help right now?
            </p>
            {config.actions.map((action) => (
              <button
                key={action.id}
                onClick={() => {
                  onAction(action.prompt);
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all group text-left"
              >
                <span className={cn("p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors", config.color)}>
                  {action.icon}
                </span>
                <span className="text-sm text-white/90 font-medium">{action.label}</span>
                <span className="ml-auto text-muted group-hover:text-white transition-colors">→</span>
              </button>
            ))}
          </div>
          
          {/* Session Stats */}
          <div className="p-3 bg-black/20 border-t border-white/5">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Current vibe detected from your typing pattern</span>
              <span className={config.color}>{config.emoji}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}