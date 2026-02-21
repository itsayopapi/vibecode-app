'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { XIcon, UsersIcon, ClockIcon, MessageCircleIcon, VideoIcon } from 'lucide-react';

interface HumanHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentVibe: string;
  stuckDuration: number; // minutes
}

export function HumanHelpModal({ isOpen, onClose, currentVibe, stuckDuration }: HumanHelpModalProps) {
  const [selectedType, setSelectedType] = useState<'chat' | 'video' | 'async'>('chat');
  const [message, setMessage] = useState('');
  
  if (!isOpen) return null;
  
  const helpers = [
    { name: 'Sarah Chen', role: 'Senior Dev', language: 'React/Rust', status: 'online', wait: '2 min' },
    { name: 'Marcus J.', role: 'Staff Engineer', language: 'Go/Node', status: 'online', wait: '5 min' },
    { name: 'Priya P.', role: 'Tech Lead', language: 'Python/AI', status: 'busy', wait: '15 min' },
  ];
  
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl w-full max-w-lg max-h-[80vh] overflow-hidden animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-pink-vc/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-pink-vc/20 flex items-center justify-center">
              <UsersIcon size={20} className="text-pink-vc" />
            </div>
            <div>
              <h3 className="font-bold text-white">Get Human Help</h3>
              <p className="text-xs text-pink-vc">
                You've been {currentVibe} for {stuckDuration} minutes
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-lg">
            <XIcon size={20} className="text-muted" />
          </button>
        </div>
        
        <div className="p-4 space-y-4 overflow-y-auto">
          {/* Help Type Selection */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'chat', label: 'Chat', icon: <MessageCircleIcon size={16} />, desc: 'Quick text help' },
              { id: 'video', label: 'Video', icon: <VideoIcon size={16} />, desc: 'Screen share session' },
              { id: 'async', label: 'Async', icon: <ClockIcon size={16} />, desc: 'Response in ~1 hour' },
            ].map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id as any)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all",
                  selectedType === type.id
                    ? "bg-lime/10 border-lime/30 text-lime"
                    : "bg-white/5 border-white/5 text-muted hover:bg-white/10"
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  {type.icon}
                  <span className="font-semibold text-sm">{type.label}</span>
                </div>
                <p className="text-xs opacity-70">{type.desc}</p>
              </button>
            ))}
          </div>
          
          {/* Available Helpers */}
          <div>
            <p className="text-xs text-muted uppercase tracking-wider mb-3">Available mentors</p>
            <div className="space-y-2">
              {helpers.map((helper) => (
                <div
                  key={helper.name}
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold">
                      {helper.name[0]}
                    </div>
                    <div className={cn(
                      "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#1a1a1a]",
                      helper.status === 'online' ? "bg-green-500" : "bg-amber-500"
                    )} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-white">{helper.name}</p>
                    <p className="text-xs text-muted">{helper.role} · {helper.language}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-lime">{helper.wait}</p>
                    <p className="text-xs text-muted">wait</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Message */}
          <div>
            <p className="text-xs text-muted uppercase tracking-wider mb-2">What's your question?</p>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe what you're stuck on..."
              rows={3}
              className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-3 py-2 text-sm placeholder:text-muted focus:outline-none focus:border-lime/50 resize-none"
            />
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-white/5 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 text-muted hover:bg-white/10 font-medium text-sm transition-colors"
          >
            Keep trying alone
          </button>
          <button
            onClick={() => {
              alert('Request sent! A mentor will join shortly.');
              onClose();
            }}
            disabled={!message.trim()}
            className="flex-1 px-4 py-2.5 rounded-xl bg-lime text-[#0d0d0d] font-semibold text-sm hover:shadow-[0_0_20px_rgba(198,241,53,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Request Help
          </button>
        </div>
      </div>
    </div>
  );
}