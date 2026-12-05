import { redirect } from 'next/navigation'
import { ReactNode } from 'react'
import { PhotosTab, UsersTab } from '@/widgets/settings-content'
import {
  DEFAULT_STATISTICS_PART,
  STATISTICS_PARTS,
  StatisticsPart,
  StatisticsTabs,
} from '@/widgets/statistics-tabs'

export type SearchParams = { part?: string }

export type StatisticsPageProps = {
  searchParams: Promise<SearchParams> | SearchParams
}

const CONTENT: Record<StatisticsPart, ReactNode> = {
  users: <UsersTab />,
  photos: <PhotosTab />,
}

export async function Statistics({ searchParams }: StatisticsPageProps) {
  const { part } = await searchParams

  const isStatisticsPart = (value: string | undefined): value is StatisticsPart =>
    !!value && STATISTICS_PARTS.includes(value as StatisticsPart)

  if (!isStatisticsPart(part)) {
    redirect(`/statistics?part=${DEFAULT_STATISTICS_PART}`)
  }

  return (
    <div>
      <StatisticsTabs part={part} />
      <div>{CONTENT[part]}</div>
    </div>
  )
}
