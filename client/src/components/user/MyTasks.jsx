import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const MyTasks = ({
  setSelectedTask,
  setActiveTab,
}) => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getMyTasks();
  }, []);

  const getMyTasks = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/api/user/my-tasks",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem(
              "token"
            )}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setTasks(data.tasks);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to load tasks");
    }
  };

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        My Tasks
      </h1>

      <div className="grid md:grid-cols-2 gap-5">

        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white p-5 rounded-lg shadow"
          >
            <h2 className="text-xl font-bold">
              {task.title}
            </h2>

            <p className="text-gray-600 mt-2">
              {task.description}
            </p>

            <p className="mt-2">
              Priority: {task.priority}
            </p>

            <p className="mt-2">
              Status: {task.status}
            </p>

            <button
              onClick={() => {
                setSelectedTask(task);
                setActiveTab("update");
              }}
              className="bg-green-600 text-white px-4 py-2 rounded mt-4"
            >
              Update Status
            </button>

          </div>
        ))}

      </div>

    </div>
  );
};

export default MyTasks;