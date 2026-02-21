'use client';

import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import type { VibeState } from '@/lib/vibeDetector';

interface VibeEntry {
  state: VibeState;
  timestamp: number;
  duration: number; // seconds in this state
}

interface VibeHistoryProps {
  history: VibeEntry[];
}

const vibeColors: Record<VibeState, string> = {
  flow: 'bg-lime',
  frustrated: 'bg-pink-vc',
  stuck: 'bg-amber-400',
  thinking: 'bg-blue-vc',
  breakthrough: 'bg-yellow-400',
  tired: 'bg-purple-400',
  confident: 'bg-green-400',
};

const vibeEmojis: Record<VibeState, string> = {
  flow: '🚀',
  frustrated: '😤',
  stuck: '😵',
  thinking: '🤔',
  breakthrough: '✨',
  tired: '💤',
  confident: '💪',
};

export function VibeHistory({ history }: VibeHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="text-center py-8 text-muted text-sm">
        No vibe data yet. Start coding to see your flow!
      </div>
    );
  }
  
  // Calculate percentages
  const totalTime = history.reduce((acc, h) => acc + h.duration, 0);
  const stateTimes: Record<string, number> = {};
  history.forEach(h => {
    stateTimes[h.state] = (stateTimes[h.state] || 0) + h.duration;
  });
  
  return (
    <div className="space-y-4">
      {/* Timeline */}
      <div className="flex items-center gap-1 h-4 rounded-full overflow-hidden bg-white/5">
        {history.map((entry, i) => (
          <div
            key={i}
            className={cn("h-full min-w-[4px]", vibeColors[entry.state])}
            style={{ flex: entry.duration }}
            title={`${entry.state} (${Math.round(entry.duration)}s)`}
          />
        ))}
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-2 gap-2">
        {Object.entries(stateTimes)
          .sort(([,a], [,b]) => b - a)
          .slice(0, 4)
          .map(([state, time]) => (
            <div key={state} className="flex items-center gap-2 bg-white/5 rounded-lg p-2">
              <span className="text-lg">{vibeEmojis[state as VibeState]}</span>
              <div className="flex-1">
                <p className="text-xs text-white/90 capitalize">{state}</p>
                <p className="text-xs text-muted">
                  {Math.round((time / totalTime) * 100)}% · {Math.round(time)}s
                </p>
              </div>
            </div>
          ))}
      </div>
      
      {/* Recent transitions */}
      <div className="space-y-2 max-h-32 overflow-y-auto">
        <p className="text-xs text-muted uppercase tracking-wider">Recent activity</p>
        {[...history].reverse().slice(0, 5).map((entry, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span>{vibeEmojis[entry.state]}</span>
            <span className="text-white/70 capitalize">{entry.state}</span>
            <span className="text-muted ml-auto">
              {formatDistanceToNow(entry.timestamp, { addSuffix: true })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}