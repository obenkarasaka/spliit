import { createTRPCRouter } from '@/trpc/init'
import { getGroupStatsProcedure } from '@/trpc/routers/groups/stats/get.procedure'
import { getGroupMonthlyStatsProcedure } from '@/trpc/routers/groups/stats/monthly.procedure'

export const groupStatsRouter = createTRPCRouter({
  get: getGroupStatsProcedure,
  monthly: getGroupMonthlyStatsProcedure,
})
