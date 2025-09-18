import { z } from 'zod'

export const todoSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  completed: z.boolean().default(false),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  dueDate: z.date().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export const noteSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  tags: z.array(z.string()).default([]),
  archived: z.boolean().default(false),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export const pomodoroSessionSchema = z.object({
  id: z.string(),
  date: z.string(),
  sessionsCompleted: z.number(),
  totalMinutes: z.number(),
  createdAt: z.date(),
})

export const timeBlockSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Title is required'),
  start: z.date(),
  end: z.date(),
  color: z.string().default('#3b82f6'),
  description: z.string().optional(),
})

export type Todo = z.infer<typeof todoSchema>
export type Note = z.infer<typeof noteSchema>
export type PomodoroSession = z.infer<typeof pomodoroSessionSchema>
export type TimeBlock = z.infer<typeof timeBlockSchema>