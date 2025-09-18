import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { pomodoroService } from '@/lib/api'
import { queryKeys } from '@/lib/react-query'
import { PomodoroSession } from '@/lib/validations'
import { toast } from '@/hooks/use-toast'

export function usePomodoroSessions() {
  return useQuery({
    queryKey: queryKeys.pomodoroSessions,
    queryFn: pomodoroService.getSessions,
  })
}

export function useSavePomodoroSession() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: pomodoroService.saveSession,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.pomodoroSessions })
      toast({
        title: 'Success',
        description: 'Pomodoro session saved successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to save pomodoro session',
        variant: 'destructive',
      })
    },
  })
}