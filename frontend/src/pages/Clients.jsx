import { getClients, DeleteClient, AddClient } from '../services/clientService'

import { useState, useEffect } from 'react'

function Clients() {

  const [clients, setClients] = useState([])

  const [search, setSearch] = useState('')

  const [showForm, setShowForm] = useState(false)

  const [form, setForm] = useState({ name: '', location: '', contact: '' })

  useEffect(() => {
    fetchClients()
  }, [])


  const fetchClients = async () => {
    const data = await getClients()
    setClients(data)
  }


  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(search.toLowerCase())
  )


  const handleDelete = async (id) => {
    await DeleteClient(id)
    fetchClients()
  }

  const handleAdd = async () => {
    await AddClient(form)
    setForm({ name: '', location: '', contact: '' })
    setShowForm(false)
    fetchClients()
  }

  return (
    <div>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Clients</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          + Add Client
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">New Client</h2>
          <div className="grid grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              placeholder="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              placeholder="Contact"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <button
            onClick={handleAdd}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Save Client
          </button>
        </div>
      )}

      <input
        type="text"
        placeholder="Search a client..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-green-500"
      />

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Location</th>
              <th className="px-6 py-3 text-left">Contact</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>

            {filteredClients.map((client) => (
              <tr key={client.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">{client.name}</td>
                <td className="px-6 py-4">{client.location}</td>
                <td className="px-6 py-4">{client.contact}</td>
                <td className="px-6 py-4 flex gap-2">

                  <button
                    onClick={() => handleDelete(client.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>


        {filteredClients.length === 0 && (
          <p className="text-center text-gray-400 py-6">No clients found.</p>
        )}
      </div>

    </div>
  )
}

export default Clients