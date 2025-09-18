import { PomodoroTimer } from '@/components/molecules/PomodoroTimer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card'
import { usePomodoroSessions } from '@/hooks/use-pomodoro'
import { formatDate } from '@/lib/utils'
import { Calendar, Clock, TrendingUp } from 'lucide-react'
import Head from 'next/head'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'
import { format, subDays } from 'date-fns'

export default function PomodoroPage() {
  const { data: sessions } = usePomodoroSessions()

  // Get last 14 days of data
  const last14Days = Array.from({ length: 14 }, (_, i) => {
    const date = subDays(new Date(), i)
    return format(date, 'yyyy-MM-dd')
  }).reverse()

  const chartData = last14Days.map(date => {
    const daySession = sessions?.find(s => s.date === date)
    return {
      date: format(new Date(date), 'MMM dd'),
      sessions: daySession?.sessionsCompleted || 0,
      minutes: daySession?.totalMinutes || 0,
    }
  })

  const totalSessions = sessions?.reduce((sum, session) => sum + session.sessionsCompleted, 0) || 0
  const totalMinutes = sessions?.reduce((sum, session) => sum + session.totalMinutes, 0) || 0
  const averagePerDay = sessions?.length ? Math.round(totalSessions / sessions.length) : 0

  return (
    <>
      <Head>
        <title>Pomodoro - TaskFlow</title>
        <meta name="description" content="Pomodoro timer and tracking" />
      </Head>
      
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Pomodoro Timer</h1>
          <p className="text-muted-foreground">
            Stay focused with the Pomodoro Technique
          </p>
        </div>

        {/* Timer */}
        <div className="flex justify-center">
          <PomodoroTimer />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSessions}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round(totalMinutes / 60)} hours total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average per Day</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averagePerDay}</div>
              <p className="text-xs text-muted-foreground">
                sessions per active day
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Days</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{sessions?.length || 0}</div>
              <p className="text-xs text-muted-foreground">
                days with sessions
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Session History (Last 14 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sessions" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Session List */}
        {sessions && sessions.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {sessions.slice(-10).reverse().map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <div className="font-medium">
                        {formatDate(new Date(session.date))}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {session.sessionsCompleted} sessions completed
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{session.totalMinutes} min</div>
                      <div className="text-sm text-muted-foreground">
                        {Math.round(session.totalMinutes / 60 * 10) / 10}h
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  )
}