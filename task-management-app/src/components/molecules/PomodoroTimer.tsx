import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { formatTime } from '@/lib/utils'
import { useSavePomodoroSession } from '@/hooks/use-pomodoro'
import { Play, Pause, RotateCcw, Coffee } from 'lucide-react'

const WORK_TIME = 25 * 60 // 25 minutes
const BREAK_TIME = 5 * 60 // 5 minutes
const LONG_BREAK_TIME = 15 * 60 // 15 minutes

export function PomodoroTimer() {
  const [timeLeft, setTimeLeft] = useState(WORK_TIME)
  const [isActive, setIsActive] = useState(false)
  const [isWork, setIsWork] = useState(true)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)
  const [totalMinutes, setTotalMinutes] = useState(0)
  
  const savePomodoroSession = useSavePomodoroSession()

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      // Timer finished
      if (isWork) {
        setSessionsCompleted(prev => prev + 1)
        setTotalMinutes(prev => prev + 25)
        
        // Save session data
        const today = new Date().toISOString().split('T')[0]
        savePomodoroSession.mutate({
          date: today,
          sessionsCompleted: 1,
          totalMinutes: 25,
        })
        
        // Switch to break
        const isLongBreak = (sessionsCompleted + 1) % 4 === 0
        setTimeLeft(isLongBreak ? LONG_BREAK_TIME : BREAK_TIME)
        setIsWork(false)
      } else {
        // Break finished, back to work
        setTimeLeft(WORK_TIME)
        setIsWork(true)
      }
      setIsActive(false)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft, isWork, sessionsCompleted, savePomodoroSession])

  const handleStart = () => {
    setIsActive(true)
  }

  const handlePause = () => {
    setIsActive(false)
  }

  const handleReset = () => {
    setIsActive(false)
    setTimeLeft(isWork ? WORK_TIME : (sessionsCompleted % 4 === 0 ? LONG_BREAK_TIME : BREAK_TIME))
  }

  const handleSkip = () => {
    setIsActive(false)
    if (isWork) {
      const isLongBreak = sessionsCompleted % 4 === 0
      setTimeLeft(isLongBreak ? LONG_BREAK_TIME : BREAK_TIME)
      setIsWork(false)
    } else {
      setTimeLeft(WORK_TIME)
      setIsWork(true)
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center space-x-2">
          {isWork ? (
            <>
              <Play className="h-5 w-5" />
              <span>Work Time</span>
            </>
          ) : (
            <>
              <Coffee className="h-5 w-5" />
              <span>Break Time</span>
            </>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="text-center space-y-6">
        <div className="text-6xl font-mono font-bold">
          {formatTime(timeLeft)}
        </div>
        
        <div className="flex justify-center space-x-2">
          {!isActive ? (
            <Button onClick={handleStart} size="lg">
              <Play className="h-4 w-4 mr-2" />
              Start
            </Button>
          ) : (
            <Button onClick={handlePause} size="lg" variant="secondary">
              <Pause className="h-4 w-4 mr-2" />
              Pause
            </Button>
          )}
          
          <Button onClick={handleReset} size="lg" variant="outline">
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          
          <Button onClick={handleSkip} size="lg" variant="ghost">
            Skip
          </Button>
        </div>
        
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Sessions completed today: {sessionsCompleted}</p>
          <p>Total minutes: {totalMinutes}</p>
        </div>
      </CardContent>
    </Card>
  )
}