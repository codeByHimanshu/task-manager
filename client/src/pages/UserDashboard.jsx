
const UserDashboard=()=> {
  return (
    <div className="min-h-screen bg-gray-100">
     

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Assigned Tasks</h3>
          <h2 className="text-4xl font-bold mt-2">10</h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Completed Tasks</h3>
          <h2 className="text-4xl font-bold mt-2">6</h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Pending Tasks</h3>
          <h2 className="text-4xl font-bold mt-2">4</h2>
        </div>
      </div>

   
      <div className="bg-white mx-8 p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">My Tasks</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3">Task</th>
              <th className="text-left py-3">Deadline</th>
              <th className="text-left py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="py-3">Build Login Page</td>
              <td>20 June 2026</td>
              <td>Pending</td>
            </tr>

            <tr>
              <td className="py-3">Backend Integration</td>
              <td>18 June 2026</td>
              <td>Completed</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserDashboard
