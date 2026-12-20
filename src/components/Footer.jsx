import React from 'react'
import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-400 rounded flex items-center justify-center text-xs font-bold">
              J
            </div>
            <span className="text-sm font-semibold text-white">NK Job Portal</span>
          </div>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} NK Job Portal. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/jobs" className="hover:text-white transition-colors">Jobs</Link>
            <Link to="/login" className="hover:text-white transition-colors">Login</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export { Footer }
export default Footer
