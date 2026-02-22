'use client'
import { Skeleton } from '@/components/ui/skeleton'
import { formatCurrency, getCurrencyFromGroup } from '@/lib/utils'
import { trpc } from '@/trpc/client'
import { useLocale, useTranslations } from 'next-intl'
import { useCurrentGroup } from '../current-group-context'

export function MonthlySpending() {
  const { groupId, group } = useCurrentGroup()
  const locale = useLocale()
  const t = useTranslations('Stats.Monthly')

  const { data } = trpc.groups.stats.monthly.useQuery({ groupId })

  if (!data || !group) {
    return (
      <div className="flex flex-col gap-6">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <Skeleton className="mt-1 h-3 w-32" />
            <Skeleton className="mt-2 h-3 w-48" />
            <Skeleton className="mt-2 h-3 w-40" />
          </div>
        ))}
      </div>
    )
  }

  const currency = getCurrencyFromGroup(group)
  const { months } = data

  if (months.length === 0) {
    return <p className="text-muted-foreground text-sm">{t('noExpenses')}</p>
  }

  return (
    <div className="flex flex-col gap-6">
      {months.map(({ month, total, categories }) => {
        const [year, monthNum] = month.split('-')
        const label = new Date(
          Number(year),
          Number(monthNum) - 1,
          1,
        ).toLocaleDateString(locale, { year: 'numeric', month: 'long' })

        return (
          <div key={month}>
            <div className="flex items-baseline justify-between">
              <span className="font-medium capitalize">{label}</span>
              <span className="text-sm font-medium">
                {formatCurrency(currency, total, locale)}
              </span>
            </div>
            <div className="mt-1 flex flex-col gap-0.5">
              {categories.map((cat) => (
                <div
                  key={cat.name}
                  className="flex items-baseline justify-between text-sm text-muted-foreground"
                >
                  <span>{cat.name}</span>
                  <span>{formatCurrency(currency, cat.total, locale)}</span>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
