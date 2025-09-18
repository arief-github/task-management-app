import { NotesList } from '@/components/organisms/NotesList'
import Head from 'next/head'

export default function NotesPage() {
  return (
    <>
      <Head>
        <title>Notes - TaskFlow</title>
        <meta name="description" content="Manage your notes" />
      </Head>
      <NotesList />
    </>
  )
}