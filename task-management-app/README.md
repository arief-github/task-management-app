# TaskFlow - Advanced Task Management Application

A comprehensive task management application built with Next.js, React Query, and TypeScript, featuring atomic design system principles.

## Features

### 🎯 Core Functionality
- **Todo Management**: Create, update, delete, and prioritize tasks
- **Notes System**: Rich note-taking with tags, search, and archiving
- **Pomodoro Timer**: Built-in focus timer with session tracking
- **Calendar Time Blocking**: Visual time management with color-coded blocks
- **Interactive Dashboard**: Analytics and insights for productivity tracking

### 🏗️ Architecture
- **Atomic Design System**: Organized components (atoms, molecules, organisms, templates)
- **React Query**: Optimistic updates, caching, and background synchronization
- **TypeScript**: Full type safety throughout the application
- **Axios Services**: Centralized API management with interceptors
- **Internationalization Ready**: Structure prepared for multi-language support

### 📊 Advanced Features
- **Priority Management**: High, medium, low priority todos with visual indicators
- **Search & Filtering**: Live search across todos and notes
- **Data Visualization**: Charts and graphs for productivity insights
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Local Storage Fallback**: Works offline for Pomodoro and Time Blocking features

## Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **State Management**: React Query (TanStack Query)
- **Styling**: Tailwind CSS with custom design system
- **HTTP Client**: Axios with interceptors
- **Validation**: Zod schemas
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd task-management-app
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Application**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── components/
│   ├── atoms/          # Basic UI elements (Button, Input, Card)
│   ├── molecules/      # Component combinations (TodoItem, NoteItem)
│   ├── organisms/      # Complex components (TodoList, Dashboard)
│   ├── templates/      # Page layouts
│   └── ui/            # Shared UI components
├── hooks/             # Custom React hooks for data fetching
├── lib/               # Utilities, API services, validations
├── pages/             # Next.js pages
└── styles/            # Global styles
```

## API Integration

The application uses JSONPlaceholder for demo data and localStorage for features not available in the free API:

- **Todos**: JSONPlaceholder `/todos` endpoint
- **Notes**: JSONPlaceholder `/posts` endpoint (adapted)
- **Pomodoro Sessions**: localStorage with React Query
- **Time Blocks**: localStorage with React Query

## Key Features Breakdown

### 📝 Todo Management
- Create todos with title, description, and due dates
- Set priority levels (high, medium, low) with visual indicators
- Mark todos as complete/incomplete
- Search and filter by priority
- Responsive card-based layout

### 📓 Notes System
- Rich text notes with title and content
- Tag system for organization
- Archive/unarchive functionality
- Live search across title, content, and tags
- Grid layout with responsive design

### ⏰ Pomodoro Timer
- 25-minute work sessions with 5-minute breaks
- Long breaks every 4 sessions
- Session tracking and statistics
- Visual timer with play/pause/reset controls
- Daily and historical session data

### 📅 Calendar Time Blocking
- Weekly calendar view
- Color-coded time blocks
- Drag-and-drop time selection
- Multiple color options for categorization
- Upcoming blocks preview

### 📊 Interactive Dashboard
- Overview cards with key metrics
- Pomodoro session charts (last 7 days)
- Todo priority distribution pie chart
- High priority todos list
- Upcoming time blocks preview

## Customization

### Adding New Features
1. Create validation schema in `lib/validations.ts`
2. Add API service in `lib/api.ts`
3. Create custom hooks in `hooks/`
4. Build components following atomic design principles
5. Add pages in `pages/` directory

### Styling
- Modify `tailwind.config.ts` for theme customization
- Update CSS variables in `styles/globals.css`
- Component styles use Tailwind classes with `cn()` utility

### API Configuration
- Update base URL in `lib/api.ts`
- Modify interceptors for authentication
- Add new service methods following existing patterns

## Performance Optimizations

- **React Query**: Automatic caching and background updates
- **Optimistic Updates**: Immediate UI feedback
- **Code Splitting**: Next.js automatic code splitting
- **Memoization**: React.memo for expensive components
- **Lazy Loading**: Dynamic imports where appropriate

## Best Practices Implemented

- **TypeScript**: Full type safety
- **Error Handling**: Comprehensive error boundaries and toast notifications
- **Accessibility**: ARIA labels and keyboard navigation
- **SEO**: Next.js Head component for meta tags
- **Performance**: Optimized re-renders and efficient state management
- **Code Organization**: Clear separation of concerns

## Contributing

1. Follow the atomic design system structure
2. Use TypeScript for all new code
3. Add proper error handling and loading states
4. Include responsive design considerations
5. Write meaningful commit messages

## License

MIT License - feel free to use this project as a starting point for your own applications.