'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

const areas = {
  fa: ['دعاوی ملکی', 'حقوق خانواده', 'حقوق تجارت و قراردادها', 'دعاوی کیفری'],
  en: [
    'Real estate disputes',
    'Family law',
    'Commercial & contract law',
    'Criminal law',
  ],
}

export default function PracticeAreas({ en }: { en: boolean }) {
  const [paused, setPaused] = useState(false)
  const labels = areas[en ? 'en' : 'fa']
  const action = paused
    ? en
      ? 'Resume rotation'
      : 'ادامه نمایش حوزه‌ها'
    : en
      ? 'Pause rotation'
      : 'توقف نمایش حوزه‌ها'
  const Icon = paused ? Play : Pause

  return (
    <div className="area-cycle" data-paused={paused}>
      <button
        type="button"
        aria-label={action}
        title={action}
        onClick={() => setPaused(!paused)}
      >
        <Icon size={14} aria-hidden />
      </button>
      <ul aria-label={en ? 'Practice areas' : 'حوزه‌های تخصص'}>
        {labels.map((label, i) => (
          <li key={label} style={{ animationDelay: `${i * 4 - 0.5}s` }}>
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
