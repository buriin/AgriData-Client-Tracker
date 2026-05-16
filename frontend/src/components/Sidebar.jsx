import { Link, useLocation, useNavigate } from 'react-router-dom'

const navItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Clients', path: '/clients' },
  { name: 'Applications', path: '/applications' },
  { name: 'Installations', path: '/installations' },
  { name: 'History', path: '/history' },
]

function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="w-64 h-screen bg-[#1a3c2e] flex flex-col">

      {/* Header */}
      <div className="p-6 border-b border-green-800">
        <h1 className="text-white text-xl font-bold">AgriData</h1>
        <p className="text-green-400 text-sm">Client Tracker</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center px-4 py-3 mb-2 rounded-lg transition-colors duration-200
              ${
                location.pathname === item.path
                  ? 'bg-green-600 text-white font-semibold'
                  : 'text-green-200 hover:bg-green-800 hover:text-white'
              }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Footer + Logout */}
      <div className="p-4 border-t border-green-800">

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 mb-3"
        >
          Logout
        </button>

        <p className="text-green-400 text-xs text-center">
          AgriData Consulting
        </p>

      </div>

    </div>
  )
}

export default Sidebar