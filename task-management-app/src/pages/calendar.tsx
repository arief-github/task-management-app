import { Calendar as CalendarComponent } from '@/components/organisms/Calendar'
import Head from 'next/head'

export default function CalendarPage() {
  return (
    <>
      <Head>
        <title>Calendar - TaskFlow</title>
        <meta name="description" content="Time blocking calendar" />
      </Head>
      <CalendarComponent />
    </>
  )
}