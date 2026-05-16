import { useState, useEffect } from 'react'

import { getUpdates, addInstallation, editInstallation, deleteInstallation } from '../services/updateService'
import { getClients } from '../services/clientService'
import { getApplications } from '../services/appService'

function Installations() {

  const [installations, setInstallations] = useState([])

  const [clients, setClients] = useState([])
  const [apps, setApps] = useState([])

  const [search, setSearch] = useState('')

  const [showForm, setShowForm] = useState(false)

  const [editId, setEditId] = useState(null)

  const [form, setForm] = useState({
    client_id: '',
    app_id: '',
    version: '',
    type: 'new_install',
    ip_address: '',
    port: '',
    notes: ''
  })

  useEffect(() => {
    fetchInstallations()
    fetchClients()
    fetchApps()
  }, [])

  const fetchInstallations = async () => {
    const data = await getUpdates()
    setInstallations(data)
  }

  const fetchClients = async () => {
    const data = await getClients()
    setClients(data)
  }

  const fetchApps = async () => {
    const data = await getApplications()
    setApps(data)
  }

  const filteredInstallations = installations.filter(inst =>
    inst.client.toLowerCase().includes(search.toLowerCase()) ||
    inst.app.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = async () => {
    await addInstallation(form)
    resetForm()
    fetchInstallations()
  }

  const handleEditClick = (inst) => {
    setEditId(inst.id)
    setShowForm(true)
    setForm({
      client_id: '',
      app_id: '',
      version: inst.version,
      type: inst.type,
      ip_address: inst.ip_address || '',
      port: inst.port || '',
      notes: inst.notes || ''
    })
  }

  const handleEdit = async () => {
    await editInstallation(editId, {
      version: form.version,
      type: form.type,
      ip_address: form.ip_address,
      port: form.port,
      notes: form.notes
    })
    resetForm()
    fetchInstallations()
  }

  const handleDelete = async (id) => {
    await deleteInstallation(id)
    fetchInstallations()
  }

  const resetForm = () => {
    setForm({ client_id: '', app_id: '', version: '', type: 'new_install', ip_address: '', port: '', notes: '' })
    setShowForm(false)
    setEditId(null)
  }

  return (
    <div>

      {/* 16. Page header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Installations</h1>
        <button
          onClick={() => { setEditId(null); setShowForm(!showForm) }}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          + Add Installation
        </button>
      </div>

      {/* 17. Add / Edit form */}
      {showForm && (
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            {/* 18. Title changes based on if we are adding or editing */}
            {editId ? 'Edit Installation' : 'New Installation'}
          </h2>
          <div className="grid grid-cols-3 gap-4">

            {/* 19. Client dropdown — only show when adding, not editing */}
            {!editId && (
              <select
                value={form.client_id}
                onChange={(e) => setForm({ ...form, client_id: e.target.value })}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select a client</option>
                {clients.map(client => (
                  <option key={client.id} value={client.id}>{client.name}</option>
                ))}
              </select>
            )}

            {/* 20. App dropdown — only show when adding, not editing */}
            {!editId && (
              <select
                value={form.app_id}
                onChange={(e) => setForm({ ...form, app_id: e.target.value })}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select an application</option>
                {apps.map(app => (
                  <option key={app.id} value={app.id}>{app.name}</option>
                ))}
              </select>
            )}

            {/* 21. Version */}
            <input
              type="text"
              placeholder="Version (ex: 1.0.0)"
              value={form.version}
              onChange={(e) => setForm({ ...form, version: e.target.value })}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            {/* 22. IP Address */}
            <input
              type="text"
              placeholder="IP Address (ex: 192.168.1.1)"
              value={form.ip_address}
              onChange={(e) => setForm({ ...form, ip_address: e.target.value })}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            {/* 23. Port */}
            <input
              type="text"
              placeholder="Port (ex: 8080)"
              value={form.port}
              onChange={(e) => setForm({ ...form, port: e.target.value })}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            {/* 24. Type dropdown */}
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="new_install">New Install</option>
              <option value="update">Update</option>
            </select>

            {/* 25. Notes */}
            <input
              type="text"
              placeholder="Notes (optional)"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="flex gap-2 mt-4">
            {/* 26. Save button — calls handleEdit or handleAdd based on editId */}
            <button
              onClick={editId ? handleEdit : handleAdd}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              {editId ? 'Save Changes' : 'Save Installation'}
            </button>
            {/* 27. Cancel button */}
            <button
              onClick={resetForm}
              className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* 28. Search bar */}
      <input
        type="text"
        placeholder="Search by client or application..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-green-500"
      />

      {/* 29. Installations table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left">Client</th>
              <th className="px-6 py-3 text-left">Application</th>
              <th className="px-6 py-3 text-left">Version</th>
              <th className="px-6 py-3 text-left">IP Address</th>
              <th className="px-6 py-3 text-left">Port</th>
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Notes</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInstallations.map((inst) => (
              <tr key={inst.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{inst.client}</td>
                <td className="px-6 py-4">{inst.app}</td>
                <td className="px-6 py-4">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-semibold">
                    v{inst.version}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500">{inst.ip_address || '-'}</td>
                <td className="px-6 py-4 text-gray-500">{inst.port || '-'}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-sm font-semibold
                    ${inst.type === 'new_install'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                    }`}>
                    {inst.type === 'new_install' ? '🆕 New Install' : '🔄 Update'}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500 text-sm">
                  {new Date(inst.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-gray-500">{inst.notes || '-'}</td>
                <td className="px-6 py-4 flex gap-2">
                  {/* 30. Edit button */}
                  <button
                    onClick={() => handleEditClick(inst)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  {/* 31. Delete button */}
                  <button
                    onClick={() => handleDelete(inst.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredInstallations.length === 0 && (
          <p className="text-center text-gray-400 py-6">No installations found.</p>
        )}
      </div>

    </div>
  )
}

export default Installations