import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const UpdateTask = ({ taskId, setActiveTab }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "",
    dueDate: "",
  });

  useEffect(() => {
    if (taskId) {
      getTask();
    }
  }, [taskId]);

  const getTask = async () => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/admin/task/${taskId}`,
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
        setFormData({
          title: data.task.title,
          description: data.task.description,
          priority: data.task.priority,
          dueDate: data.task.dueDate?.split("T")[0],
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:3000/api/admin/update-task/${taskId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",

            Authorization: `Bearer ${localStorage.getItem(
              "token"
            )}`,
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success("Task Updated");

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
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-5">
        Update Task
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Task Title"
          className="w-full border p-3 rounded"
        />

        <textarea
          rows="4"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border p-3 rounded"
        />

        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-3 rounded"
          >
            Save Changes
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveTab("tasks")
            }
            className="bg-green-600 text-white px-6 py-3 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateTask;