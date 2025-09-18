import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { timeBlockService } from '@/lib/api'
import { queryKeys } from '@/lib/react-query'
import { TimeBlock } from '@/lib/validations'
import { toast } from '@/hooks/use-toast'

export function useTimeBlocks() {
  return useQuery({
    queryKey: queryKeys.timeBlocks,
    queryFn: timeBlockService.getAll,
  })
}

export function useCreateTimeBlock() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: timeBlockService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.timeBlocks })
      toast({
        title: 'Success',
        description: 'Time block created successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to create time block',
        variant: 'destructive',
      })
    },
  })
}

export function useUpdateTimeBlock() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string } & Partial<TimeBlock>) =>
      timeBlockService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.timeBlocks })
      toast({
        title: 'Success',
        description: 'Time block updated successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to update time block',
        variant: 'destructive',
      })
    },
  })
}

export function useDeleteTimeBlock() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: timeBlockService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.timeBlocks })
      toast({
        title: 'Success',
        description: 'Time block deleted successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to delete time block',
        variant: 'destructive',
      })
    },
  })
}