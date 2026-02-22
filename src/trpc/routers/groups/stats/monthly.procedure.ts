import { getGroupExpenses } from '@/lib/api'
import { baseProcedure } from '@/trpc/init'
import { z } from 'zod'

export const getGroupMonthlyStatsProcedure = baseProcedure
  .input(z.object({ groupId: z.string().min(1) }))
  .query(async ({ input: { groupId } }) => {
    const expenses = await getGroupExpenses(groupId)

    const byMonth: Record<
      string,
      Record<string, { name: string; grouping: string; total: number }>
    > = {}

    for (const expense of expenses) {
      if (expense.isReimbursement || !expense.expenseDate) continue
      const date = expense.expenseDate
      const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      const catName = expense.category?.name ?? 'General'
      const catGrouping = expense.category?.grouping ?? 'Uncategorized'
      if (!byMonth[month]) byMonth[month] = {}
      if (!byMonth[month][catName]) {
        byMonth[month][catName] = { name: catName, grouping: catGrouping, total: 0 }
      }
      byMonth[month][catName].total += expense.amount
    }

    const months = Object.entries(byMonth)
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([month, cats]) => ({
        month,
        total: Object.values(cats).reduce((s, c) => s + c.total, 0),
        categories: Object.values(cats).sort((a, b) => b.total - a.total),
      }))

    return { months }
  })
