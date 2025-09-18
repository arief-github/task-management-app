import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
      retry: (failureCount, error: any) => {
        if (error?.response?.status === 404) return false
        return failureCount < 3
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
})

// Query Keys
export const queryKeys = {
  todos: ['todos'] as const,
  todo: (id: string) => ['todos', id] as const,
  notes: ['notes'] as const,
  note: (id: string) => ['notes', id] as const,
  pomodoroSessions: ['pomodoro-sessions'] as const,
  timeBlocks: ['time-blocks'] as const,
}