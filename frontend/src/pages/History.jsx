import { useState, useEffect } from 'react'

import { getUpdates } from '../services/updateService'

function History() {

  const [updates, setUpdates] = useState([])

  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchUpdates()
  }, [])

  const fetchUpdates = async () => {
    const data = await getUpdates()
    setUpdates(data)
  }


  const filteredUpdates = updates.filter(update =>
    update.client.toLowerCase().includes(search.toLowerCase()) ||
    update.app.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">History</h1>
        <p className="text-gray-500 text-sm mt-1">All installations and updates</p>
      </div>

      <input
        type="text"
        placeholder="Search by client or application..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-green-500"
      />

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left">Client</th>
              <th className="px-6 py-3 text-left">Application</th>
              <th className="px-6 py-3 text-left">Version</th>
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Notes</th>
            </tr>
          </thead>
          <tbody>
            {filteredUpdates.map((update) => (
              <tr key={update.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{update.client}</td>
                <td className="px-6 py-4">{update.app}</td>
                <td className="px-6 py-4">

                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-semibold">
                    v{update.version}
                  </span>
                </td>
                <td className="px-6 py-4">

                  <span className={`px-2 py-1 rounded-full text-sm font-semibold
                    ${update.type === 'new_install'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                    }`}>
                    {update.type === 'new_install' ? '🆕 New Install' : '🔄 Update'}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500 text-sm">

                  {new Date(update.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-gray-500">{update.notes || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredUpdates.length === 0 && (
          <p className="text-center text-gray-400 py-6">No history found.</p>
        )}
      </div>

    </div>
  )
}

export default History