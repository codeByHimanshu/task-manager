import { useState } from "react";
import { useSelector } from "react-redux";

import MyTasks from "../components/user/MyTasks";
import UpdateTaskStatus from "../components/user/UpdateTaskStatus";

function UserDashboard() {
  const user = useSelector(
    (state) => state.auth.user
  );

  const [activeTab, setActiveTab] =
    useState("tasks");

  const [selectedTask, setSelectedTask] =
    useState(null);

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="bg-green-500 text-white px-8 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          User Dashboard
        </h1>

        <div>
          <h2 className="font-semibold">
            {user?.name}
          </h2>
          <p>{user?.role}</p>
        </div>

      </div>

      <div className="p-6">

        {activeTab === "tasks" && (
          <MyTasks
            setSelectedTask={
              setSelectedTask
            }
            setActiveTab={
              setActiveTab
            }
          />
        )}

        {activeTab === "update" && (
          <UpdateTaskStatus
            task={selectedTask}
            setActiveTab={
              setActiveTab
            }
          />
        )}

      </div>

    </div>
  );
}

export default UserDashboard;