import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const AssignTask = () => {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);

  const [taskId, setTaskId] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    getTasks();
    getUsers();
  }, []);

  const getTasks = async () => {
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
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getUsers = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/api/admin/all-users",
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
        setUsers(data.users);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleAssign = async (e) => {
    e.preventDefault();

    if (!taskId || !userId) {
      return toast.warning(
        "Select Task and User"
      );
    }

    try {
      const response = await fetch(
        `http://localhost:3000/api/admin/assign-task/${taskId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",

            Authorization: `Bearer ${localStorage.getItem(
              "token"
            )}`,
          },

          body: JSON.stringify({
            userId,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success(
          "Task Assigned Successfully"
        );

        setTaskId("");
        setUserId("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">

      <h1 className="text-2xl font-bold mb-6">
        Assign Task
      </h1>

      <form
        onSubmit={handleAssign}
        className="space-y-5"
      >
        <select
          value={taskId}
          onChange={(e) =>
            setTaskId(e.target.value)
          }
          className="w-full border p-3 rounded"
        >
          <option value="">
            Select Task
          </option>

          {tasks.map((task) => (
            <option
              key={task._id}
              value={task._id}
            >
              {task.title}
            </option>
          ))}
        </select>

        <select
          value={userId}
          onChange={(e) =>
            setUserId(e.target.value)
          }
          className="w-full border p-3 rounded"
        >
          <option value="">
            Select User
          </option>

          {users.map((user) => (
            <option
              key={user._id}
              value={user._id}
            >
              {user.name}
            </option>
          ))}
        </select>

        <button
          className="bg-green-600 text-white px-6 py-3 rounded"
        >
          Assign Task
        </button>
      </form>
    </div>
  );
};

export default AssignTask;