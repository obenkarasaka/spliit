import { MonthlySpending } from '@/app/groups/[groupId]/stats/monthly-category-spending'
import { Totals } from '@/app/groups/[groupId]/stats/totals'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useTranslations } from 'next-intl'

export function TotalsPageClient() {
  const t = useTranslations('Stats')

  return (
    <>
      <Card className="mb-4">
        <CardHeader>
          <CardTitle>{t('Totals.title')}</CardTitle>
          <CardDescription>{t('Totals.description')}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col space-y-4">
          <Totals />
        </CardContent>
      </Card>
      <Card className="mb-4">
        <CardHeader>
          <CardTitle>{t('Monthly.title')}</CardTitle>
          <CardDescription>{t('Monthly.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <MonthlySpending />
        </CardContent>
      </Card>
    </>
  )
}
