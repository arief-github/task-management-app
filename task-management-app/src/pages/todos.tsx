import { TodoList } from '@/components/organisms/TodoList'
import Head from 'next/head'

export default function TodosPage() {
  return (
    <>
      <Head>
        <title>Todos - TaskFlow</title>
        <meta name="description" content="Manage your todos" />
      </Head>
      <TodoList />
    </>
  )
}