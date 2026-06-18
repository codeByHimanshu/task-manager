import { useState } from "react";
import { useSelector } from "react-redux";

import CreateTask from "../components/admin/CreateTask";
import AllTasks from "../components/admin/AllTasks";
import UpdateTask from "../components/admin/UpdateTask";
import AssignTask from "../components/admin/AssignTask";

function AdminDashboard() {
  const user = useSelector((state) => state.auth.user);

  const [activeTab, setActiveTab] = useState("tasks");

  const [selectedTaskId, setSelectedTaskId] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-green-500 text-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>

        <div className="flex gap-3">
          <button
            onClick={() => setActiveTab("create")}
            className=" text-white px-4 py-2 rounded"
          >
            Create Task
          </button>

          <button
            onClick={() => setActiveTab("tasks")}
            className=" text-white px-4 py-2 rounded"
          >
            All Tasks
          </button>

          <button
            onClick={() => setActiveTab("assign")}
            className=" text-white px-4 py-2 rounded"
          >
            Assign Task
          </button>
        </div>

        <div>
          <h2 className="font-semibold">{user?.name}</h2>
        </div>
      </div>

      <div className="p-6">
        {activeTab === "create" && <CreateTask />}

        {activeTab === "tasks" && (
          <AllTasks
            setSelectedTaskId={setSelectedTaskId}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === "update" && (
          <UpdateTask taskId={selectedTaskId} setActiveTab={setActiveTab} />
        )}

        {activeTab === "assign" && <AssignTask />}
      </div>
    </div>
  );
}

export default AdminDashboard;
