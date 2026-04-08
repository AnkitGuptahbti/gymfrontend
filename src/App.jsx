import 'react-toastify/dist/ReactToastify.css'
import './index.css'
import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { Topbar, Sidebar } from './components/layout/Layout'
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { MembersPage } from './pages/MembersPage'
import { GymsPage } from './pages/GymsPage'
import { PlansPage } from './pages/PlansPage'
import { OwnersPage } from './pages/OwnersPage'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* Login Route */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />

        {/* Protected Routes with Layout */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="flex h-screen bg-gray-50">
                {/* Sidebar */}
                <Sidebar
                  isOpen={sidebarOpen}
                  onClose={() => setSidebarOpen(false)}
                />

                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                  {/* Topbar */}
                  <Topbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

                  {/* Page Content */}
                  <main className="flex-1 overflow-auto">
                    <Routes>
                      <Route path="/dashboard" element={<DashboardPage />} />
                      <Route path="/members" element={<MembersPage />} />
                      <Route path="/gyms" element={<GymsPage />} />
                      <Route path="/plans" element={<PlansPage />} />
                      <Route path="/owners" element={<OwnersPage />} />
                      <Route path="/" element={<DashboardPage />} />
                    </Routes>
                  </main>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}
