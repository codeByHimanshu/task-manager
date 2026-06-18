import { useState } from "react";
import { toast } from "react-toastify";

const UpdateTaskStatus = ({ task, setActiveTab }) => {
  const [status, setStatus] = useState(task?.status || "");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:3000/api/user/update-status/${task._id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",

            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },

          body: JSON.stringify({
            status,
          }),
        },
      );

      const data = await response.json();

      if (data.success) {
        toast.success("Status Updated");

        setActiveTab("tasks");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4">Update Task Status</h1>

      <h2 className="text-lg font-semibold mb-2">{task?.title}</h2>

      <p className="text-gray-600 mb-5">{task?.description}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border p-3 rounded"
        >
          <option value="Pending">Pending</option>

          <option value="In Progress">In Progress</option>

          <option value="Completed">Completed</option>
        </select>

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-3 rounded"
          >
            Update Status
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("tasks")}
            className="bg-gray-500 text-white px-6 py-3 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateTaskStatus;
