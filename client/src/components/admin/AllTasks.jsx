import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const AllTasks = ({
  setSelectedTaskId,
  setActiveTab,
}) => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getAllTasks();
  }, []);

  const getAllTasks = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/api/admin/all-tasks",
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
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch tasks");
    }
  };

  const handleDelete = async (taskId) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/admin/delete-task/${taskId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem(
              "token"
            )}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success("Task Deleted");

        setTasks((prev) =>
          prev.filter(
            (task) => task._id !== taskId
          )
        );
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="p-6">
     
      {tasks.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow">
          No Tasks Found
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white rounded-lg shadow p-5"
            >
              <h2 className="text-xl font-semibold mb-2">
                {task.title}
              </h2>

              <p className="text-gray-600 mb-4">
                {task.description}
              </p>

              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold">
                    Priority:
                  </span>{" "}
                  {task.priority}
                </p>

                <p>
                  <span className="font-semibold">
                    Status:
                  </span>{" "}
                  {task.status}
                </p>
                <p>
                  <span className="font-semibold">
                    Assigned To:
                  </span>{" "}
                  {task.assignedTo?.name}
                </p>

                <p>
                  <span className="font-semibold">
                    Due Date:
                  </span>{" "}
                  {new Date(
                    task.dueDate
                  ).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => {
                    setSelectedTaskId(
                      task._id
                    );
                    setActiveTab("update");
                  }}
                  className="flex-1 bg-green-600 hover:bg-red-800 text-white py-2 rounded"
                >
                  Update
                </button>

                <button
                  onClick={() =>
                    handleDelete(task._id)
                  }
                  className="flex-1 bg-green-600 hover:bg-red-800 text-white py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllTasks;