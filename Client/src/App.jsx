import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import LandingPage from './Pages/Landing Page/Landingpage'
import Register from './Pages/Auth/Register'
import Login from './Pages/Auth/Login'
import Scanner from './Pages/Scanner/Scanner'
import Dashboard from './Pages/Dashboard/Dashboard'
// import Home from './Pages/Home/Home'
import Events from './Pages/Events/Events'
import EventDetails from './Pages/EventDetails/EventDetails'
import CreateEvent from './Pages/CreateEvent/CreateEvent'
import CheckPoint from './Pages/CheckPoint/CheckPoint'
import Account from './Pages/Account/Account'


function App() {
  return (
    <>
    <Toaster position="top-right" />
    <Router>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/createevent' element={<CreateEvent />} />
        <Route path='/checkpoint' element={<CheckPoint />} />
        <Route path='/events' element={<Events />} />
        <Route path='/events/:id' element={<EventDetails />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path="/scanner" element={<Scanner />} />
        <Route path='/account' element={<Account />}  />
      </Routes>
    </Router>
    </>
  )
}

export default App

