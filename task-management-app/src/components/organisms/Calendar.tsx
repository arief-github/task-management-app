import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { useTimeBlocks, useCreateTimeBlock, useDeleteTimeBlock } from '@/hooks/use-time-blocks'
import { TimeBlock } from '@/lib/validations'
import { formatDate, formatTime } from '@/lib/utils'
import { Calendar as CalendarIcon, Plus, Trash2, Clock } from 'lucide-react'
import { format, startOfWeek, addDays, isSameDay, parseISO } from 'date-fns'

const COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // yellow
  '#8b5cf6', // purple
  '#06b6d4', // cyan
  '#f97316', // orange
  '#84cc16', // lime
]

export function Calendar() {
  const { data: timeBlocks, isLoading } = useTimeBlocks()
  const createTimeBlock = useCreateTimeBlock()
  const deleteTimeBlock = useDeleteTimeBlock()
  
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newBlock, setNewBlock] = useState({
    title: '',
    start: '',
    end: '',
    color: COLORS[0],
    description: '',
  })

  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 })
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  const handleCreateBlock = () => {
    if (newBlock.title.trim() && newBlock.start && newBlock.end) {
      const startDateTime = new Date(`${format(selectedDate, 'yyyy-MM-dd')}T${newBlock.start}`)
      const endDateTime = new Date(`${format(selectedDate, 'yyyy-MM-dd')}T${newBlock.end}`)
      
      if (endDateTime > startDateTime) {
        createTimeBlock.mutate({
          title: newBlock.title.trim(),
          start: startDateTime,
          end: endDateTime,
          color: newBlock.color,
          description: newBlock.description.trim() || undefined,
        })
        setNewBlock({ title: '', start: '', end: '', color: COLORS[0], description: '' })
        setShowCreateForm(false)
      }
    }
  }

  const getBlocksForDate = (date: Date) => {
    return timeBlocks?.filter(block => 
      isSameDay(new Date(block.start), date)
    ).sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()) || []
  }

  if (isLoading) {
    return <div className="text-center py-8">Loading calendar...</div>
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <CalendarIcon className="h-5 w-5" />
              <span>Time Blocking Calendar</span>
            </CardTitle>
            <Button onClick={() => setShowCreateForm(!showCreateForm)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Time Block
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Create form */}
          {showCreateForm && (
            <div className="space-y-3 p-4 border rounded-lg bg-muted/50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Input
                  placeholder="Block title..."
                  value={newBlock.title}
                  onChange={(e) => setNewBlock(prev => ({ ...prev, title: e.target.value }))}
                />
                <div className="flex space-x-2">
                  <Input
                    type="time"
                    value={newBlock.start}
                    onChange={(e) => setNewBlock(prev => ({ ...prev, start: e.target.value }))}
                  />
                  <Input
                    type="time"
                    value={newBlock.end}
                    onChange={(e) => setNewBlock(prev => ({ ...prev, end: e.target.value }))}
                  />
                </div>
              </div>
              
              <Input
                placeholder="Description (optional)..."
                value={newBlock.description}
                onChange={(e) => setNewBlock(prev => ({ ...prev, description: e.target.value }))}
              />
              
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">Color:</span>
                <div className="flex space-x-1">
                  {COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setNewBlock(prev => ({ ...prev, color }))}
                      className={`w-6 h-6 rounded-full border-2 ${
                        newBlock.color === color ? 'border-gray-900' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button 
                  onClick={handleCreateBlock} 
                  disabled={!newBlock.title.trim() || !newBlock.start || !newBlock.end}
                >
                  Create Block
                </Button>
                <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* Week navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => setSelectedDate(prev => addDays(prev, -7))}
            >
              Previous Week
            </Button>
            <h3 className="text-lg font-semibold">
              {format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}
            </h3>
            <Button
              variant="outline"
              onClick={() => setSelectedDate(prev => addDays(prev, 7))}
            >
              Next Week
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Calendar grid */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {weekDays.map((day) => {
          const dayBlocks = getBlocksForDate(day)
          const isToday = isSameDay(day, new Date())
          const isSelected = isSameDay(day, selectedDate)
          
          return (
            <Card 
              key={day.toISOString()} 
              className={`cursor-pointer transition-all hover:shadow-md ${
                isSelected ? 'ring-2 ring-primary' : ''
              } ${isToday ? 'bg-blue-50 dark:bg-blue-950' : ''}`}
              onClick={() => setSelectedDate(day)}
            >
              <CardHeader className="pb-2">
                <div className="text-center">
                  <div className="text-sm font-medium">
                    {format(day, 'EEE')}
                  </div>
                  <div className={`text-lg font-bold ${isToday ? 'text-blue-600' : ''}`}>
                    {format(day, 'd')}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0 space-y-1">
                {dayBlocks.map((block) => (
                  <div
                    key={block.id}
                    className="p-2 rounded text-xs text-white relative group"
                    style={{ backgroundColor: block.color }}
                  >
                    <div className="font-medium truncate">{block.title}</div>
                    <div className="flex items-center space-x-1 text-xs opacity-90">
                      <Clock className="h-3 w-3" />
                      <span>
                        {format(new Date(block.start), 'HH:mm')} - {format(new Date(block.end), 'HH:mm')}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-1 right-1 h-4 w-4 opacity-0 group-hover:opacity-100 text-white hover:bg-white/20"
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteTimeBlock.mutate(block.id)
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
                
                {dayBlocks.length === 0 && (
                  <div className="text-xs text-muted-foreground text-center py-2">
                    No blocks
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}