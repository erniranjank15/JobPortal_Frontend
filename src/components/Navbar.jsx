import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { logoutUser } from '../features/auth/authThunk.js'
import { toast } from 'react-toastify'

const Navbar = () => {
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const handleLogout = async () => {
    await dispatch(logoutUser())
    toast.success("Logged out!")
    navigate('/')
    setMenuOpen(false)
    setUserMenuOpen(false)
  }

  const close = () => setMenuOpen(false)

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <nav className='bg-gray-900 text-white px-4 md:px-8 py-3.5 sticky top-0 z-50 shadow-sm border-b border-gray-700'>
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        <Link to="/" onClick={close} className='flex items-center gap-2'>
          <div className='w-8 h-8 bg-gray-400 rounded-lg flex items-center justify-center text-sm font-bold'>
            J
          </div>
          <span className='text-lg font-bold tracking-tight'>NK Job Portal</span>
        </Link>

        {/* Desktop Menu */}
        <div className='hidden md:flex gap-6 items-center text-sm font-medium'>
          <Link to="/" className='hover:text-gray-300 transition-colors' onClick={close}>Home</Link>
          <Link to="/jobs" className='hover:text-gray-300 transition-colors' onClick={close}>Jobs</Link>
          {user?.role === "recruiter" && (
            <Link to="/post-job" className='hover:text-gray-300 transition-colors' onClick={close}>Post Job</Link>
          )}
          {user?.role === "recruiter" && (
            <Link to="/recruiterdashboard" className='hover:text-gray-300 transition-colors' onClick={close}>Dashboard</Link>
          )}
          {user?.role === "applicant" && (
            <Link to="/dashboard" className='hover:text-gray-300 transition-colors' onClick={close}>My Applications</Link>
          )}
        </div>

        {/* Desktop Actions */}
        <div className='hidden md:flex items-center gap-3'>
          {!user && (
            <>
              <Link to="/login" className='text-sm hover:text-gray-300 transition-colors'>Login</Link>
              <Link to="/register" className='btn-primary text-sm'>Register</Link>
            </>
          )}
          {user && (
            <div className='relative' onClick={() => setUserMenuOpen(!userMenuOpen)} role="button" tabIndex={0}>
              <div className='flex items-center gap-2 cursor-pointer'>
                <span className='text-sm text-gray-300 hidden sm:inline'>{user?.name}</span>
                <div className='w-8 h-8 rounded-full bg-gray-600 text-white flex items-center justify-center text-xs font-medium'>
                  {initials}
                </div>
              </div>
              {userMenuOpen && (
                <div className='absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50 text-gray-900'>
                  <Link to="/profile" className='block px-4 py-2 text-sm hover:bg-gray-50'>👤 Profile</Link>
                  {user.resume && (
                    <a href={user.resume} target="_blank" rel="noopener noreferrer" className='block px-4 py-2 text-sm hover:bg-gray-50'>📄 View Resume</a>
                  )}
                  <div className='border-t border-gray-100' />
                  <button onClick={handleLogout} className='block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50'>Logout</button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button className='md:hidden focus:outline-none' onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className='md:hidden border-t border-gray-700 pt-4 pb-6 bg-gray-900/95 backdrop-blur'>
          <div className='px-4 space-y-3'>
            <Link to="/" onClick={close} className='block px-3 py-2 rounded-lg hover:bg-gray-800 text-sm font-medium'>Home</Link>
            <Link to="/jobs" onClick={close} className='block px-3 py-2 rounded-lg hover:bg-gray-800 text-sm font-medium'>Jobs</Link>
            {user?.role === "recruiter" && (
              <>
                <Link to="/post-job" onClick={close} className='block px-3 py-2 rounded-lg hover:bg-gray-800 text-sm font-medium'>Post Job</Link>
                <Link to="/recruiterdashboard" onClick={close} className='block px-3 py-2 rounded-lg hover:bg-gray-800 text-sm font-medium'>Dashboard</Link>
              </>
            )}
            {user?.role === "applicant" && (
              <Link to="/dashboard" onClick={close} className='block px-3 py-2 rounded-lg hover:bg-gray-800 text-sm font-medium'>My Applications</Link>
            )}
            {user && (
              <div className='pt-4 border-t border-gray-700 space-y-2'>
                <Link to="/profile" onClick={close} className='block px-3 py-2 rounded-lg hover:bg-gray-800 text-sm font-medium'>👤 Profile</Link>
                <button onClick={handleLogout} className='block w-full text-left px-3 py-2 rounded-lg hover:bg-red-900/20 text-red-400 font-medium text-sm'>Logout</button>
              </div>
            )}
            {!user && (
              <div className='pt-4 border-t border-gray-700 space-y-2'>
                <Link to="/login" onClick={close} className='block px-3 py-2 rounded-lg hover:bg-gray-800 text-sm font-medium'>Login</Link>
                <Link to="/register" onClick={close} className='block px-3 py-2 rounded-lg hover:bg-gray-800 text-sm font-medium'>Register</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
