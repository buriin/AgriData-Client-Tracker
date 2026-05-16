import { useEffect, useState } from 'react'
import { getClients } from '../services/clientService'
import { getApplications } from '../services/appService'
import { getUpdates } from '../services/updateService'

function Dashboard() {
  const [clients, setClients] = useState([])
  const [apps, setApps] = useState([])
  const [updates, setUpdates] = useState([])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const clientsData = await getClients()
    const appsData = await getApplications()
    const updatesData = await getUpdates()

    setClients(clientsData)
    setApps(appsData)
    setUpdates(updatesData)
  }

  const latestUpdates = updates.slice(0, 5)

  return (
    <div>

      {/* Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Overview of your system</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-500 text-sm">Clients</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {clients.length}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-500 text-sm">Applications</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {apps.length}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-500 text-sm">Installations</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {updates.length}
          </p>
        </div>

      </div>

      {/* Latest Activity */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-700">
            Recent Activity
          </h2>
        </div>

        <table className="w-full">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left">Client</th>
              <th className="px-6 py-3 text-left">Application</th>
              <th className="px-6 py-3 text-left">Version</th>
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Date</th>
            </tr>
          </thead>

          <tbody>
            {latestUpdates.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">

                <td className="px-6 py-4 font-medium">
                  {item.client}
                </td>

                <td className="px-6 py-4">
                  {item.app}
                </td>

                <td className="px-6 py-4">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-semibold">
                    v{item.version}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-sm font-semibold
                    ${item.type === 'new_install'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                    }`}>
                    {item.type === 'new_install' ? '🆕 New Install' : '🔄 Update'}
                  </span>
                </td>

                <td className="px-6 py-4 text-gray-500 text-sm">
                  {new Date(item.date).toLocaleDateString()}
                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {latestUpdates.length === 0 && (
          <p className="text-center text-gray-400 py-6">
            No recent activity.
          </p>
        )}
      </div>

    </div>
  )
}

export default Dashboard