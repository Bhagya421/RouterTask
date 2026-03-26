import './App.css'
import Home from './Components/Home'
import Courses from './Components/Courses'
import Events from './Components/Events'
import Teachers from './Components/Teachers'
import Contact from './Components/Contact'
import { BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'

function App() {

  return (
    <>

    <Router>

      <nav>
        <h1>Student Portal</h1>
        <Link to="/">Home</Link> |
        <Link to="/courses">Courses</Link> |
        <Link to="/teachers">Teachers</Link> |
        <Link to="/events">Events</Link> |
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </Router>

    </>
  )
}

export default App
