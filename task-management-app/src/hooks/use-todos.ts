import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { todoService } from '@/lib/api'
import { queryKeys } from '@/lib/react-query'
import { Todo } from '@/lib/validations'
import { toast } from '@/hooks/use-toast'

export function useTodos() {
  return useQuery({
    queryKey: queryKeys.todos,
    queryFn: todoService.getAll,
  })
}

export function useCreateTodo() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: todoService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos })
      toast({
        title: 'Success',
        description: 'Todo created successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to create todo',
        variant: 'destructive',
      })
    },
  })
}

export function useUpdateTodo() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string } & Partial<Todo>) =>
      todoService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos })
      toast({
        title: 'Success',
        description: 'Todo updated successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to update todo',
        variant: 'destructive',
      })
    },
  })
}

export function useDeleteTodo() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: todoService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos })
      toast({
        title: 'Success',
        description: 'Todo deleted successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to delete todo',
        variant: 'destructive',
      })
    },
  })
}