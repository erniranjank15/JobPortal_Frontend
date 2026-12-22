import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchCurrentUser } from './features/auth/authThunk.js'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Sidebar from './components/Sidebar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Jobs from './pages/Jobs.jsx'
import JobDetails from './pages/JobDetails.jsx'
import Dashboard from './pages/Dashboard.jsx'
import RecruiterDashboard from './pages/RecruiterDashboard.jsx'
import PostJob from './pages/PostJob.jsx'
import EditJob from './pages/EditJob.jsx'
import Profile from './pages/Profile.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import ResetPassword from './pages/ResetPassword.jsx'

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchCurrentUser())
  }, [dispatch])

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <main className="flex-1 flex flex-col">
              <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetails />} />

            <Route path="/profile" element={
              <ProtectedRoute><Profile /></ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute role="applicant"><Dashboard /></ProtectedRoute>
            } />
            <Route path="/recruiterdashboard" element={
              <ProtectedRoute role="recruiter"><RecruiterDashboard /></ProtectedRoute>
            } />
            <Route path="/post-job" element={
              <ProtectedRoute role="recruiter"><PostJob /></ProtectedRoute>
            } />
            <Route path="/edit-job/:id" element={
              <ProtectedRoute role="recruiter"><EditJob /></ProtectedRoute>
            } />
              </Routes>
            </main>
            <Footer />
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} pauseOnHover />
    </BrowserRouter>
  )
}



export default App
