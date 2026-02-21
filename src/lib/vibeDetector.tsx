export type VibeState = 'flow' | 'thinking' | 'frustrated' | 'stuck' | 'breakthrough' | 'tired' | 'confident';

interface TypingMetrics {
  keystrokes: number;
  backspaces: number;
  pauses: number; // seconds between keystrokes
  errors: number;
  duration: number; // seconds
}

export function detectVibe(metrics: TypingMetrics): { state: VibeState; confidence: number } {
  const { keystrokes, backspaces, pauses, errors, duration } = metrics;
  
  // Calculate ratios
  const backspaceRatio = backspaces / keystrokes;
  const errorRate = errors / keystrokes;
  const speed = keystrokes / duration; // keys per second
  
  // Flow: fast, smooth, few errors
  if (speed > 3 && backspaceRatio < 0.1 && errorRate < 0.05) {
    return { state: 'flow', confidence: 0.9 };
  }
  
  // Frustrated: lots of backspaces, pauses, errors
  if (backspaceRatio > 0.3 || (errorRate > 0.2 && speed > 2)) {
    return { state: 'frustrated', confidence: 0.85 };
  }
  
  // Stuck: slow, many errors, long pauses
  if (speed < 1 && errorRate > 0.15 && pauses > 5) {
    return { state: 'stuck', confidence: 0.8 };
  }
  
  // Breakthrough: was stuck, now fast and correct
  if (speed > 4 && backspaceRatio < 0.05 && errorRate === 0) {
    return { state: 'breakthrough', confidence: 0.75 };
  }
  
  // Tired: very slow, many pauses
  if (speed < 0.5 && pauses > 10) {
    return { state: 'tired', confidence: 0.7 };
  }
  
  // Default
  return { state: 'thinking', confidence: 0.5 };
}

export function getVibeResponse(state: VibeState): string {
  const responses: Record<VibeState, string[]> = {
    flow: [
      "You're in the zone! 🚀 I'll stay quiet unless you need me.",
      "Flow state detected. Keep going!",
      "Beautiful momentum. Don't let me interrupt."
    ],
    thinking: [
      "Take your time. Good thinking takes space.",
      "No rush. Let the idea come to you."
    ],
    frustrated: [
      "I can feel the frustration. Let's take a breath together. Want a hint, or should we break this down smaller?",
      "This is hard, and that's okay. Every developer hits walls. Want to talk it through?",
      "You're closer than you think. Want me to show you the next step?"
    ],
    stuck: [
      "You've been on this for a bit. Want a different explanation? Or maybe a 5-minute break?",
      "Sometimes stepping back helps. Want to try explaining the problem to me out loud?",
      "This concept is tricky. Let me try a different angle — visual, analogy, or step-by-step?"
    ],
    breakthrough: [
      "YES! 🎉 That's it! You just had a breakthrough!",
      "BOOM! 💥 See what happens when you stick with it?",
      "Beautiful! That moment of clarity — nothing beats it. Save this feeling!"
    ],
    tired: [
      "You've been coding a while. Your brain is working hard. Maybe save and take a walk?",
      "Coding tired leads to bugs. Rest now, conquer later?",
      "Your future self will thank you for taking a break now."
    ],
    confident: [
      "You're crushing this! Want me to challenge you with an edge case?",
      "Confidence looks good on you. Ready for the next level?"
    ]
  };
  
  const options = responses[state];
  return options[Math.floor(Math.random() * options.length)];
}