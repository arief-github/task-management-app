import { Dashboard } from '@/components/organisms/Dashboard'
import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>Dashboard - TaskFlow</title>
        <meta name="description" content="Task management dashboard" />
      </Head>
      <Dashboard />
    </>
  )
}