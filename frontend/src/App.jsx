import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import Applications from './pages/Applications'
import Installations from './pages/Installations'
import History from './pages/History'
import Sidebar from './components/Sidebar'

import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  const token = localStorage.getItem('token')

  return (
    <BrowserRouter>
      <Routes>

        {/* Auth pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected app */}
        <Route
          path="/*"
          element={
            token ? (
              <div className="flex h-screen bg-gray-100">
                <Sidebar />
                <div className="flex-1 overflow-y-auto p-6">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/clients" element={<Clients />} />
                    <Route path="/applications" element={<Applications />} />
                    <Route path="/installations" element={<Installations />} />
                    <Route path="/history" element={<History />} />
                  </Routes>
                </div>
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App