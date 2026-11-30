'use client'

import { useCallback, useEffect, useState } from 'react'
import { CaretDown } from '@phosphor-icons/react'
import { HOLIDAY_DESIGNS, HolidayDesign, holidayConfig } from '@/lib/holiday'
import { sans } from './shared'

// ─── Dev-only hero design switcher ───────────────────────────────────────────
// Rendered only under `npm run dev` (see HolidayHero). Your pick is saved in this
// browser only; the live site always shows `holidayConfig.design`.

export type DesignChoice = HolidayDesign | 'original'

const OPTIONS: readonly { id: DesignChoice; name: string; blurb: string }[] = [
  ...HOLIDAY_DESIGNS,
  { id: 'original', name: 'Original', blurb: 'The regular hero with Reign’s photo' },
]

const DESIGN_KEY = 'mbr-dev:holiday-design'
const COLLAPSED_KEY = 'mbr-dev:holiday-design-collapsed'

function load(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage unavailable (private window etc.). The switcher still works for this visit.
  }
}

export function DesignSwitcher({
  value,
  onChange,
}: {
  value: DesignChoice
  onChange: (design: DesignChoice) => void
}) {
  const [collapsed, setCollapsed] = useState(false)

  // Restore the last pick from this browser
  useEffect(() => {
    const saved = load(DESIGN_KEY)
    if (saved && OPTIONS.some((o) => o.id === saved)) onChange(saved as DesignChoice)
    setCollapsed(load(COLLAPSED_KEY) === '1')
  }, [onChange])

  const select = useCallback(
    (design: DesignChoice) => {
      onChange(design)
      save(DESIGN_KEY, design)
    },
    [onChange]
  )

  const toggle = (next: boolean) => {
    setCollapsed(next)
    save(COLLAPSED_KEY, next ? '1' : '0')
  }

  // [ and ] cycle through the designs
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '[' && e.key !== ']') return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement
      if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return

      // A previously clicked option would keep its focus ring and look selected
      if (target.closest('#holiday-design-switcher')) target.blur()

      const index = OPTIONS.findIndex((o) => o.id === value)
      const step = e.key === ']' ? 1 : -1
      select(OPTIONS[(index + step + OPTIONS.length) % OPTIONS.length].id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [value, select])

  const current = OPTIONS.find((o) => o.id === value) ?? OPTIONS[0]

  return (
    <div className="fixed bottom-4 right-4 z-[100] text-white" style={sans} id="holiday-design-switcher">
      {collapsed ? (
        <button
          type="button"
          onClick={() => toggle(false)}
          className="flex items-center gap-2 rounded-full bg-black/85 backdrop-blur-md px-4 py-2.5 text-[11px] font-semibold tracking-wide shadow-xl ring-1 ring-white/15 hover:ring-[#C5A059]/60 transition"
          aria-label="Open hero design switcher"
        >
          <span className="text-[#C5A059]">✦</span>
          {current.name}
        </button>
      ) : (
        <div className="w-64 rounded-xl bg-black/85 backdrop-blur-md shadow-2xl ring-1 ring-white/15 overflow-hidden">
          <div className="flex items-start justify-between gap-2 px-4 pt-3 pb-2.5 border-b border-white/10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Hero design</p>
              <p className="mt-0.5 text-[10px] text-white/50">
                Dev only · press <kbd className="text-white/80">[</kbd> <kbd className="text-white/80">]</kbd> to cycle
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggle(true)}
              className="p-1 -mr-1 text-white/60 hover:text-white transition-colors"
              aria-label="Minimize hero design switcher"
            >
              <CaretDown size={16} weight="bold" />
            </button>
          </div>

          <ul className="p-2 space-y-1">
            {OPTIONS.map((option) => {
              const selected = option.id === value
              return (
                <li key={option.id}>
                  <button
                    type="button"
                    onClick={() => select(option.id)}
                    aria-pressed={selected}
                    className={`w-full text-left rounded-lg px-3 py-2 transition outline-none focus-visible:outline-dashed focus-visible:outline-1 focus-visible:outline-white/40 ${
                      selected ? 'bg-[#C5A059]/15 ring-1 ring-[#C5A059]' : 'hover:bg-white/5'
                    }`}
                  >
                    <span
                      className={`flex items-center justify-between gap-2 text-xs font-semibold ${selected ? 'text-[#C5A059]' : ''}`}
                    >
                      {option.name}
                      {option.id === holidayConfig.design && (
                        <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059]">Live</span>
                      )}
                    </span>
                    <span className="mt-0.5 block text-[10px] leading-snug text-white/50">{option.blurb}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          <p className="px-4 py-2.5 border-t border-white/10 text-[10px] leading-snug text-white/50">
            To ship a design, set <code className="text-white/80">design</code> in lib/holiday.ts
          </p>
        </div>
      )}
    </div>
  )
}
