import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { noteService } from '@/lib/api'
import { queryKeys } from '@/lib/react-query'
import { Note } from '@/lib/validations'
import { toast } from '@/hooks/use-toast'

export function useNotes() {
  return useQuery({
    queryKey: queryKeys.notes,
    queryFn: noteService.getAll,
  })
}

export function useCreateNote() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: noteService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.notes })
      toast({
        title: 'Success',
        description: 'Note created successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to create note',
        variant: 'destructive',
      })
    },
  })
}

export function useUpdateNote() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string } & Partial<Note>) =>
      noteService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.notes })
      toast({
        title: 'Success',
        description: 'Note updated successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to update note',
        variant: 'destructive',
      })
    },
  })
}

export function useDeleteNote() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: noteService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.notes })
      toast({
        title: 'Success',
        description: 'Note deleted successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to delete note',
        variant: 'destructive',
      })
    },
  })
}