import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card'
import { Badge } from '@/components/atoms/Badge'
import { useTodos } from '@/hooks/use-todos'
import { useNotes } from '@/hooks/use-notes'
import { usePomodoroSessions } from '@/hooks/use-pomodoro'
import { useTimeBlocks } from '@/hooks/use-time-blocks'
import { 
  CheckCircle2, 
  FileText, 
  Clock, 
  Calendar,
  TrendingUp,
  Target,
  Archive,
  AlertCircle
} from 'lucide-react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { format, subDays, isAfter } from 'date-fns'

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b']

export function Dashboard() {
  const { data: todos } = useTodos()
  const { data: notes } = useNotes()
  const { data: pomodoroSessions } = usePomodoroSessions()
  const { data: timeBlocks } = useTimeBlocks()

  // Calculate stats
  const todoStats = {
    total: todos?.length || 0,
    completed: todos?.filter(t => t.completed).length || 0,
    pending: todos?.filter(t => !t.completed).length || 0,
    highPriority: todos?.filter(t => t.priority === 'high' && !t.completed).length || 0,
  }

  const noteStats = {
    total: notes?.length || 0,
    active: notes?.filter(n => !n.archived).length || 0,
    archived: notes?.filter(n => n.archived).length || 0,
  }

  // Pomodoro stats for last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), i)
    return format(date, 'yyyy-MM-dd')
  }).reverse()

  const pomodoroChartData = last7Days.map(date => {
    const daySession = pomodoroSessions?.find(s => s.date === date)
    return {
      date: format(new Date(date), 'MMM dd'),
      sessions: daySession?.sessionsCompleted || 0,
      minutes: daySession?.totalMinutes || 0,
    }
  })

  // Todo priority distribution
  const priorityData = [
    { name: 'High', value: todos?.filter(t => t.priority === 'high').length || 0, color: '#ef4444' },
    { name: 'Medium', value: todos?.filter(t => t.priority === 'medium').length || 0, color: '#f59e0b' },
    { name: 'Low', value: todos?.filter(t => t.priority === 'low').length || 0, color: '#10b981' },
  ]

  const totalPomodoroSessions = pomodoroSessions?.reduce((sum, session) => sum + session.sessionsCompleted, 0) || 0
  const totalPomodoroMinutes = pomodoroSessions?.reduce((sum, session) => sum + session.totalMinutes, 0) || 0

  const upcomingTimeBlocks = timeBlocks?.filter(block => 
    isAfter(new Date(block.start), new Date())
  ).slice(0, 5) || []

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Todos</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todoStats.total}</div>
            <p className="text-xs text-muted-foreground">
              {todoStats.completed} completed, {todoStats.pending} pending
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Notes</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{noteStats.total}</div>
            <p className="text-xs text-muted-foreground">
              {noteStats.active} active, {noteStats.archived} archived
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pomodoro Sessions</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPomodoroSessions}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round(totalPomodoroMinutes / 60)} hours total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time Blocks</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{timeBlocks?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              {upcomingTimeBlocks.length} upcoming
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pomodoro Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Pomodoro Sessions (Last 7 Days)</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={pomodoroChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sessions" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Priority Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Todo Priority Distribution</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* High Priority Todos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <span>High Priority Todos</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todoStats.highPriority === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No high priority todos pending
              </p>
            ) : (
              <div className="space-y-2">
                {todos?.filter(t => t.priority === 'high' && !t.completed).slice(0, 5).map(todo => (
                  <div key={todo.id} className="flex items-center justify-between p-2 border rounded">
                    <span className="font-medium">{todo.title}</span>
                    <Badge variant="destructive">High</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Time Blocks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Upcoming Time Blocks</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingTimeBlocks.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No upcoming time blocks
              </p>
            ) : (
              <div className="space-y-2">
                {upcomingTimeBlocks.map(block => (
                  <div key={block.id} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <div className="font-medium">{block.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {format(new Date(block.start), 'MMM dd, HH:mm')} - {format(new Date(block.end), 'HH:mm')}
                      </div>
                    </div>
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: block.color }}
                    />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}