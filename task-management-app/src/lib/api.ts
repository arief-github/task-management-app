import axios from 'axios'
import { Todo, Note, PomodoroSession, TimeBlock } from './validations'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// API Services
export const todoService = {
  getAll: async (): Promise<Todo[]> => {
    const response = await api.get('/todos')
    return response.data.slice(0, 10).map((todo: any) => ({
      ...todo,
      priority: 'medium',
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000),
    }))
  },
  
  create: async (todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>): Promise<Todo> => {
    const response = await api.post('/todos', todo)
    return {
      ...response.data,
      ...todo,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  },
  
  update: async (id: string, todo: Partial<Todo>): Promise<Todo> => {
    const response = await api.put(`/todos/${id}`, todo)
    return {
      ...response.data,
      ...todo,
      updatedAt: new Date(),
    }
  },
  
  delete: async (id: string): Promise<void> => {
    await api.delete(`/todos/${id}`)
  },
}

export const noteService = {
  getAll: async (): Promise<Note[]> => {
    const response = await api.get('/posts')
    return response.data.slice(0, 10).map((post: any) => ({
      id: post.id.toString(),
      title: post.title,
      content: post.body,
      tags: ['general'],
      archived: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    }))
  },
  
  create: async (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Promise<Note> => {
    const response = await api.post('/posts', note)
    return {
      ...response.data,
      ...note,
      id: response.data.id.toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  },
  
  update: async (id: string, note: Partial<Note>): Promise<Note> => {
    const response = await api.put(`/posts/${id}`, note)
    return {
      ...response.data,
      ...note,
      updatedAt: new Date(),
    }
  },
  
  delete: async (id: string): Promise<void> => {
    await api.delete(`/posts/${id}`)
  },
}

// Mock services for features not available in JSONPlaceholder
export const pomodoroService = {
  getSessions: async (): Promise<PomodoroSession[]> => {
    // Mock data - in real app, this would be stored in backend
    const sessions = localStorage.getItem('pomodoroSessions')
    return sessions ? JSON.parse(sessions) : []
  },
  
  saveSession: async (session: Omit<PomodoroSession, 'id' | 'createdAt'>): Promise<PomodoroSession> => {
    const sessions = await pomodoroService.getSessions()
    const newSession: PomodoroSession = {
      ...session,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
    }
    sessions.push(newSession)
    localStorage.setItem('pomodoroSessions', JSON.stringify(sessions))
    return newSession
  },
}

export const timeBlockService = {
  getAll: async (): Promise<TimeBlock[]> => {
    const blocks = localStorage.getItem('timeBlocks')
    return blocks ? JSON.parse(blocks) : []
  },
  
  create: async (block: Omit<TimeBlock, 'id'>): Promise<TimeBlock> => {
    const blocks = await timeBlockService.getAll()
    const newBlock: TimeBlock = {
      ...block,
      id: Math.random().toString(36).substr(2, 9),
    }
    blocks.push(newBlock)
    localStorage.setItem('timeBlocks', JSON.stringify(blocks))
    return newBlock
  },
  
  update: async (id: string, block: Partial<TimeBlock>): Promise<TimeBlock> => {
    const blocks = await timeBlockService.getAll()
    const index = blocks.findIndex(b => b.id === id)
    if (index !== -1) {
      blocks[index] = { ...blocks[index], ...block }
      localStorage.setItem('timeBlocks', JSON.stringify(blocks))
      return blocks[index]
    }
    throw new Error('Time block not found')
  },
  
  delete: async (id: string): Promise<void> => {
    const blocks = await timeBlockService.getAll()
    const filtered = blocks.filter(b => b.id !== id)
    localStorage.setItem('timeBlocks', JSON.stringify(filtered))
  },
}

export default api