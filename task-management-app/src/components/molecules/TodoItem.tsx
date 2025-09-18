import React from 'react'
import { Card, CardContent } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { Badge } from '@/components/atoms/Badge'
import { Todo } from '@/lib/validations'
import { useUpdateTodo, useDeleteTodo } from '@/hooks/use-todos'
import { formatDate } from '@/lib/utils'
import { CheckCircle2, Circle, Trash2, Calendar, AlertCircle } from 'lucide-react'

interface TodoItemProps {
  todo: Todo
}

export function TodoItem({ todo }: TodoItemProps) {
  const updateTodo = useUpdateTodo()
  const deleteTodo = useDeleteTodo()

  const handleToggleComplete = () => {
    updateTodo.mutate({
      id: todo.id,
      completed: !todo.completed,
    })
  }

  const handleDelete = () => {
    deleteTodo.mutate(todo.id)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'destructive'
      case 'medium':
        return 'warning'
      case 'low':
        return 'secondary'
      default:
        return 'default'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="h-4 w-4" />
      case 'medium':
        return <AlertCircle className="h-4 w-4" />
      case 'low':
        return <Circle className="h-4 w-4" />
      default:
        return null
    }
  }

  return (
    <Card className={`transition-all hover:shadow-md ${todo.completed ? 'opacity-60' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggleComplete}
              className="mt-0.5"
            >
              {todo.completed ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              ) : (
                <Circle className="h-5 w-5" />
              )}
            </Button>
            
            <div className="flex-1 space-y-2">
              <h3 className={`font-medium ${todo.completed ? 'line-through text-muted-foreground' : ''}`}>
                {todo.title}
              </h3>
              
              {todo.description && (
                <p className="text-sm text-muted-foreground">
                  {todo.description}
                </p>
              )}
              
              <div className="flex items-center space-x-2">
                <Badge variant={getPriorityColor(todo.priority)} className="flex items-center space-x-1">
                  {getPriorityIcon(todo.priority)}
                  <span className="capitalize">{todo.priority}</span>
                </Badge>
                
                {todo.dueDate && (
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(new Date(todo.dueDate))}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}