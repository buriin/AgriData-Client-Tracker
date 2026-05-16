import { useState } from 'react'
import { register } from '../services/authService'
import { useNavigate, Link } from 'react-router-dom'

function Register() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: ''
  })

  const navigate = useNavigate()

  const handleRegister = async () => {
    const data = await register(form)

    if (data.message === 'User registered successfully') {
      alert('Account created! You can login now.')
      navigate('/login')
    } else {
      alert(data.message || 'Registration failed')
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow w-96">

        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Register
        </h1>

        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className="w-full border rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <button
          onClick={handleRegister}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Register
        </button>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-green-600 font-semibold">
            Login
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Register