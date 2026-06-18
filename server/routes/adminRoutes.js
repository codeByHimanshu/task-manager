import express from "express"
import { createTask,assignTask,updateTask,deleteTask,getAllTasks, getAllUsers } from "../controllers/taskControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const adminRouter = express.Router();

 adminRouter.post("/create-task",authMiddleware,adminMiddleware,createTask)
 adminRouter.put("/assign-task/:taskId",authMiddleware,adminMiddleware,assignTask)
adminRouter.put("/update-task/:taskId",authMiddleware,adminMiddleware,updateTask)
adminRouter.delete("/delete-task/:taskId",authMiddleware,adminMiddleware,deleteTask )
adminRouter.get("/all-tasks",authMiddleware,adminMiddleware,getAllTasks)
adminRouter.get("/all-users",authMiddleware,adminMiddleware, getAllUsers)

export default adminRouter;