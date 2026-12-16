import { Router } from "express"
import { authUser } from "../middleware/auth.middleware.js"
import { chatController, deleteChat, getChats, getMessages } from "../controllers/chat.controller.js"

const chatRouter = Router()

/** 
 * method Post /api/chats 
 */
chatRouter.post("/message", authUser, chatController)


chatRouter.get("/", authUser, getChats)


chatRouter.get("/:chatId/messages", authUser, getMessages)


chatRouter.delete("/delete/:chatId", authUser, deleteChat)

export default chatRouter