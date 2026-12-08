import { Statistics } from '@/_pages/statistics'
import { StatisticsPageProps } from '@/_pages/statistics/Statistics'

export default async function StatisticsPage({ searchParams }: StatisticsPageProps) {
  return <Statistics searchParams={searchParams} />
}
