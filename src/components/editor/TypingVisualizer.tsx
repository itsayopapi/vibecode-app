'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface TypingVisualizerProps {
  keystrokeCount: number;
  currentVibe: string;
}

export function TypingVisualizer({ keystrokeCount, currentVibe }: TypingVisualizerProps) {
  const [bars, setBars] = useState<number[]>([20, 35, 45, 30, 55, 40, 60, 35, 45, 25]);
  
  useEffect(() => {
    // Animate bars based on typing activity
    const interval = setInterval(() => {
      setBars(prev => prev.map(() => Math.random() * 60 + 20));
    }, 200);
    
    return () => clearInterval(interval);
  }, [keystrokeCount]);
  
  const vibeColors: Record<string, string> = {
    flow: 'bg-lime',
    frustrated: 'bg-pink-vc',
    stuck: 'bg-amber-400',
    thinking: 'bg-blue-vc',
    breakthrough: 'bg-yellow-400',
    tired: 'bg-purple-400',
  };
  
  return (
    <div className="flex items-end gap-1 h-8 px-2">
      {bars.map((height, i) => (
        <div
          key={i}
          className={cn(
            "w-1 rounded-full transition-all duration-200",
            vibeColors[currentVibe] || 'bg-white/30'
          )}
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}