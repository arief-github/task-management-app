import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { Badge } from '@/components/atoms/Badge'
import { Note } from '@/lib/validations'
import { useUpdateNote, useDeleteNote } from '@/hooks/use-notes'
import { formatDate } from '@/lib/utils'
import { Archive, ArchiveRestore, Trash2, Tag } from 'lucide-react'

interface NoteItemProps {
  note: Note
}

export function NoteItem({ note }: NoteItemProps) {
  const updateNote = useUpdateNote()
  const deleteNote = useDeleteNote()

  const handleToggleArchive = () => {
    updateNote.mutate({
      id: note.id,
      archived: !note.archived,
    })
  }

  const handleDelete = () => {
    deleteNote.mutate(note.id)
  }

  return (
    <Card className={`transition-all hover:shadow-md ${note.archived ? 'opacity-60' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{note.title}</CardTitle>
          <div className="flex space-x-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggleArchive}
            >
              {note.archived ? (
                <ArchiveRestore className="h-4 w-4" />
              ) : (
                <Archive className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDelete}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {note.content}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {note.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                <Tag className="h-3 w-3 mr-1" />
                {tag}
              </Badge>
            ))}
          </div>
          
          <span className="text-xs text-muted-foreground">
            {formatDate(new Date(note.updatedAt))}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}