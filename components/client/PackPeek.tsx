'use client';

import { useState } from 'react';

const SAMPLES: Record<
  string,
  { label: string; hook: string; caption: string; image: string }
> = {
  '1': {
    label: 'Day 1 — Launch hook',
    hook: '“I made a game you can finish a run of in about a minute. Here’s your first shot.”',
    caption:
      'Introduce the game in 3 short lines: what it is, how one run works, and your link. End with one question — “What score do you think you’d get on your first try?” Blanks for: game name, run length, play link.',
    image:
      'Your title / home screen plus one mid-game screenshot side by side. Post to: Facebook profile or Page first, then share to one relevant group with a fresh first line.',
  },
  '8': {
    label: 'Day 8 — Feature spotlight',
    hook: '“This is the feature most players miss on their first run.”',
    caption:
      'Spotlight ONE mechanic, mode, or power-up. Explain it in two sentences, give a real example score or moment, then invite people to try that feature specifically today. Blanks for: feature name, example, link.',
    image:
      'A screenshot where the feature is visibly happening — not the menu. Post to: Facebook, and save the same image as a Pinterest Pin with the feature in the Pin title.',
  },
  '17': {
    label: 'Day 17 — Rematch',
    hook: '“You beat me yesterday. Same setup, one run each — rematch?”',
    caption:
      'Post your new score, name the exact challenge (same mode, one run), and set a simple prize-free stake: loser has to share the winner’s post. Tag or call out yesterday’s players by name in the comments. Blanks for: your score, mode, deadline.',
    image:
      'Your score / results screen with the clock or final moment visible. Post to: the same place yesterday’s challenge ran, so the same people see the rematch.',
  },
  '24': {
    label: 'Day 24 — Best-run story',
    hook: '“13 with 10 seconds left. 17 when the buzzer went.”',
    caption:
      'Tell one real run as a mini-story: where you started, what changed late, final score. Break down the scoring in plain lines so readers can picture beating it, then ask for their best finish. Blanks for: start score, turning point, final score.',
    image:
      'Two frames from the same run — early score and final score. Post to: Facebook and a group where score posts are welcome; use the final frame as a Pinterest Pin.',
  },
};

const DAYS = ['1', '8', '17', '24'] as const;

export function PackPeek() {
  const [day, setDay] = useState<string>('1');
  const s = SAMPLES[day];

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4" role="tablist" aria-label="Sample templates">
        {DAYS.map((d) => (
          <button
            key={d}
            role="tab"
            aria-selected={day === d}
            onClick={() => setDay(d)}
            className={
              day === d
                ? 'rounded-full px-4 py-2.5 text-sm font-bold bg-slate-100 text-slate-950 border border-slate-100 transition-colors'
                : 'rounded-full px-4 py-2.5 text-sm font-bold bg-slate-900 text-slate-200 border border-slate-700 hover:border-slate-500 transition-colors'
            }
          >
            {SAMPLES[d].label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        className="bg-slate-900 border border-slate-800 rounded-2xl p-6 grid gap-6 md:grid-cols-3"
      >
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            Hook — first line
          </h4>
          <p className="text-lg font-bold text-white leading-snug">{s.hook}</p>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            Caption — structure
          </h4>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{s.caption}</p>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            Image idea + where to post
          </h4>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{s.image}</p>
        </div>
      </div>
    </div>
  );
}
