import { useState } from 'react'
import { Menu, X, LogOut, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'

const NavLink = ({ to, icon: Icon, label, onClick }) => {
  return (
    <a
      href={to}
      onClick={onClick}
      className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
    >
      <Icon size={20} />
      <span>{label}</span>
    </a>
  )
}

export const Topbar = ({ onMenuClick }) => {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Menu Toggle */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-gray-600 hover:text-gray-900"
        >
          <Menu size={24} />
        </button>

        {/* App Title */}
        <h1 className="text-2xl font-bold text-blue-600 hidden md:block">
          💪 Gym Manager
        </h1>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
          >
            <User size={20} />
            <span className="hidden sm:inline">{user?.name}</span>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
              <div className="px-4 py-3 border-b">
                <p className="font-semibold">{user?.name}</p>
                <p className="text-sm text-gray-600">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 flex items-center gap-2 text-red-600 hover:bg-red-50 text-left"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate()
  const [openMenus, setOpenMenus] = useState({})

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }))
  }

  const handleNavigation = (path) => {
    navigate(path)
    onClose()
  }

  const menuItems = [
    { label: 'Dashboard', icon: '📊', path: '/dashboard' },
    { label: 'Members', icon: '👥', path: '/members' },
    { label: 'Gyms', icon: '🏢', path: '/gyms' },
    { label: 'Plans', icon: '💳', path: '/plans' },
    { label: 'Owners', icon: '👤', path: '/owners' },
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-600 to-blue-700 text-white transform transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:relative`}
      >
        {/* Header */}
        <div className="p-6 border-b border-blue-500 flex items-center justify-between">
          <h2 className="text-xl font-bold">💪 GymHub</h2>
          <button onClick={onClose} className="lg:hidden">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left text-white hover:bg-blue-500 rounded-lg transition-colors"
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-500">
          <p className="text-xs text-blue-200">© 2024 Gym Manager</p>
        </div>
      </aside>
    </>
  )
}
