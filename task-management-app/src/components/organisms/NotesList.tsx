import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { NoteItem } from '@/components/molecules/NoteItem'
import { useNotes, useCreateNote } from '@/hooks/use-notes'
import { Plus, Search, Archive, FileText } from 'lucide-react'

export function NotesList() {
  const { data: notes, isLoading } = useNotes()
  const createNote = useCreateNote()
  
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newNote, setNewNote] = useState({ title: '', content: '', tags: '' })
  const [searchTerm, setSearchTerm] = useState('')
  const [showArchived, setShowArchived] = useState(false)

  const handleCreateNote = () => {
    if (newNote.title.trim() && newNote.content.trim()) {
      createNote.mutate({
        title: newNote.title.trim(),
        content: newNote.content.trim(),
        tags: newNote.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        archived: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      setNewNote({ title: '', content: '', tags: '' })
      setShowCreateForm(false)
    }
  }

  const filteredNotes = notes?.filter(note => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesArchiveFilter = showArchived ? note.archived : !note.archived
    
    return matchesSearch && matchesArchiveFilter
  }) || []

  if (isLoading) {
    return <div className="text-center py-8">Loading notes...</div>
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Notes</span>
            </CardTitle>
            <div className="flex space-x-2">
              <Button
                variant={showArchived ? "default" : "outline"}
                size="sm"
                onClick={() => setShowArchived(!showArchived)}
              >
                <Archive className="h-4 w-4 mr-2" />
                {showArchived ? 'Show Active' : 'Show Archived'}
              </Button>
              <Button onClick={() => setShowCreateForm(!showCreateForm)}>
                <Plus className="h-4 w-4 mr-2" />
                New Note
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notes, content, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Create note form */}
          {showCreateForm && (
            <div className="space-y-3 p-4 border rounded-lg bg-muted/50">
              <Input
                placeholder="Note title..."
                value={newNote.title}
                onChange={(e) => setNewNote(prev => ({ ...prev, title: e.target.value }))}
              />
              <textarea
                placeholder="Write your note content..."
                value={newNote.content}
                onChange={(e) => setNewNote(prev => ({ ...prev, content: e.target.value }))}
                className="w-full min-h-[100px] p-3 border border-input rounded-md bg-background resize-none"
              />
              <Input
                placeholder="Tags (comma separated)..."
                value={newNote.tags}
                onChange={(e) => setNewNote(prev => ({ ...prev, tags: e.target.value }))}
              />
              <div className="flex space-x-2">
                <Button onClick={handleCreateNote} disabled={!newNote.title.trim() || !newNote.content.trim()}>
                  Create Note
                </Button>
                <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notes grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNotes.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="text-center py-8 text-muted-foreground">
              {searchTerm 
                ? 'No notes match your search' 
                : showArchived 
                  ? 'No archived notes'
                  : 'No notes yet. Create one above!'}
            </CardContent>
          </Card>
        ) : (
          filteredNotes.map((note) => (
            <NoteItem key={note.id} note={note} />
          ))
        )}
      </div>
    </div>
  )
}