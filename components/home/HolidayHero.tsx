'use client'

import { useState, type ComponentType } from 'react'
import { Hero } from './Hero'
import { NoirHero } from './holiday/NoirHero'
import { PeppermintHero } from './holiday/PeppermintHero'
import { SpotlightHero } from './holiday/SpotlightHero'
import { EvergreenHero } from './holiday/EvergreenHero'
import { DesignSwitcher, type DesignChoice } from './holiday/DesignSwitcher'
import type { HolidayDesignProps } from './holiday/shared'
import { holidayConfig, type HolidayDesign } from '@/lib/holiday'

const DESIGNS: Record<HolidayDesign, ComponentType<HolidayDesignProps>> = {
  noir: NoirHero,
  peppermint: PeppermintHero,
  spotlight: SpotlightHero,
  evergreen: EvergreenHero,
}

export function HolidayHero({ products }: HolidayDesignProps) {
  const [design, setDesign] = useState<DesignChoice>(holidayConfig.design)
  const Design = design === 'original' ? null : DESIGNS[design]

  return (
    <>
      {Design ? <Design products={products} /> : <Hero />}
      {process.env.NODE_ENV === 'development' && <DesignSwitcher value={design} onChange={setDesign} />}
    </>
  )
}
