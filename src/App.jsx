import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import Task1 from './pages/task1'
import Task2 from './pages/task2'
import Task3 from './pages/task3'
import Task4 from './pages/task4'
import Task5 from './pages/task5'
import Task6 from './pages/task6'
import './App.css'

const tasks = [
  {
    id: 1,
    title: 'Personal Info',
    subtitle: 'Display Personal Info with JSX',
    description: 'Name, profession & hobby using JSX',
  },
  {
    id: 2,
    title: 'Date & Time',
    subtitle: 'Display Current Date & Time',
    description: 'Dynamically display the current date and time',
  },
  {
    id: 3,
    title: 'Dynamic Greeting',
    subtitle: 'Dynamic Greeting Message',
    description: 'Update greeting based on a variable',
  },
  {
    id: 4,
    title: 'List with map()',
    subtitle: 'Display List Using map()',
    description: 'Render JSON list as a table using map()',
  },
  {
    id: 5,
    title: 'User Card',
    subtitle: 'User Card with Props',
    description: 'Functional component accepting name, age, email',
  },
  {
    id: 6,
    title: 'Product List',
    subtitle: 'Parent-Child Components',
    description: 'Parent passes products array to child component',
  },
]

function Home() {
  const navigate = useNavigate()

  return (
    <div className="home">
      <header className="home-header">
        <span className="week-badge">Week 1</span>
        <h1>React Assignment</h1>
        <p>6 tasks covering JSX, components & props</p>
      </header>

      <div className="cards-grid">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="task-card"
            onClick={() => navigate(`/task${task.id}`)}
          >
            <div className="card-number">Task {task.id}</div>
            <h2 className="card-title">{task.title}</h2>
            <p className="card-subtitle">{task.subtitle}</p>
            <p className="card-desc">{task.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/task1" element={<Task1 />} />
        <Route path="/task2" element={<Task2 />} />
        <Route path="/task3" element={<Task3 />} />
        <Route path="/task4" element={<Task4 />} />
        <Route path="/task5" element={<Task5 />} />
        <Route path="/task6" element={<Task6 />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App