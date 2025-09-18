import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { TodoItem } from '@/components/molecules/TodoItem'
import { useTodos, useCreateTodo } from '@/hooks/use-todos'
import { generateId } from '@/lib/utils'
import { Plus, Search, Filter } from 'lucide-react'

export function TodoList() {
  const { data: todos, isLoading } = useTodos()
  const createTodo = useCreateTodo()
  
  const [newTodoTitle, setNewTodoTitle] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')

  const handleCreateTodo = () => {
    if (newTodoTitle.trim()) {
      createTodo.mutate({
        title: newTodoTitle.trim(),
        description: '',
        completed: false,
        priority: 'medium' as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      setNewTodoTitle('')
    }
  }

  const filteredTodos = todos?.filter(todo => {
    const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPriority = priorityFilter === 'all' || todo.priority === priorityFilter
    return matchesSearch && matchesPriority
  }) || []

  if (isLoading) {
    return <div className="text-center py-8">Loading todos...</div>
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Todo List</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add new todo */}
          <div className="flex space-x-2">
            <Input
              placeholder="Add a new todo..."
              value={newTodoTitle}
              onChange={(e) => setNewTodoTitle(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCreateTodo()}
              className="flex-1"
            />
            <Button onClick={handleCreateTodo} disabled={!newTodoTitle.trim()}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Search and filter */}
          <div className="flex space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search todos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-3 py-2 border border-input rounded-md bg-background"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Todo items */}
      <div className="space-y-3">
        {filteredTodos.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8 text-muted-foreground">
              {searchTerm || priorityFilter !== 'all' 
                ? 'No todos match your filters' 
                : 'No todos yet. Add one above!'}
            </CardContent>
          </Card>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))
        )}
      </div>
    </div>
  )
}