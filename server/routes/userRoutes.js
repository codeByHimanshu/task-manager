import express from 'express'

import { getMyTasks,updateTaskStatus } from '../controllers/userTaskController.js'
import authMiddleware from '../middleware/authMiddleware.js'
import userMiddleware from '../middleware/userMiddleware.js'
const userRouter = express.Router()


 userRouter.get( "/my-tasks",authMiddleware, userMiddleware, getMyTasks)

userRouter.put( "/update-status/:taskId", authMiddleware, userMiddleware,updateTaskStatus)


export default userRouter