function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <div className="bg-blue-600 text-white px-8 py-4 flex justify-between">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button className="bg-white text-blue-600 px-4 py-2 rounded-md">
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Total Employees</h3>
          <h2 className="text-4xl font-bold mt-2">25</h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Total Tasks</h3>
          <h2 className="text-4xl font-bold mt-2">120</h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Completed Tasks</h3>
          <h2 className="text-4xl font-bold mt-2">85</h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Pending Tasks</h3>
          <h2 className="text-4xl font-bold mt-2">35</h2>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="bg-white mx-8 p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Recent Tasks</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3">Task</th>
              <th className="text-left py-3">Assigned To</th>
              <th className="text-left py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="py-3">Create Landing Page</td>
              <td>Rahul</td>
              <td>Pending</td>
            </tr>

            <tr>
              <td className="py-3">Connect API</td>
              <td>Aman</td>
              <td>Completed</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;