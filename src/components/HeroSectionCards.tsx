import { DATA_HOMEPAGE, getDateDiff } from '../lib/data'
import { useToday } from '../lib/hydration'
import type { NovaThemeProps } from '../types/theme'

function formatYearsMonths(duration: { years: number; months: number }) {
  return `${duration.years} yr${duration.years === 1 ? '' : 's'} ${duration.months} mo${duration.months === 1 ? '' : 's'}`
}

export default function HeroSectionCards({ theme }: NovaThemeProps) {
  const today = useToday()
  const homepageStats = [
    {
      label: 'IQ',
      value: DATA_HOMEPAGE.iq
    },
    {
      label: 'Coding Exp',
      value: formatYearsMonths(getDateDiff(today, DATA_HOMEPAGE.codingStartDate))
    },
    {
      label: 'Age',
      value: formatYearsMonths(getDateDiff(today, DATA_HOMEPAGE.birthDate))
    }
  ]

  return (
    <div className="mb-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:mr-10 lg:grid-cols-3">
      {homepageStats.map((stat) => (
        <div
          key={stat.label}
          className="bg-theme-highlight/25 overflow-hidden rounded-lg px-4 py-3 shadow-sm transition-transform duration-300 hover:-translate-y-1 sm:px-5 sm:py-4"
        >
          <p
            className="font-google-sans-medium mb-1 text-center text-[12px] uppercase sm:text-left"
            style={{ color: theme.secondaryText }}
          >
            {stat.label}
          </p>
          <p
            className="font-google-sans-bold text-center text-[24px] leading-tight sm:text-left sm:text-[26px] lg:text-[24px]"
            style={{ color: theme.text }}
          >
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  )
}
