import chatModel from "../models/chat.model.js"
import messageModel from "../models/message.model.js"
import { generateResponse, generateChatTitle } from "../services/ai.service.js"


export async function chatController(req, res) {
    const { message, chatId } = req.body

    let title = null, chat = null;

    if(!chatId){
        title = await generateChatTitle(message)
        chat = await chatModel.create({
        user: req.user.id,
        title: title
    })
    } else {
        chat = await chatModel.findOne({
            _id: chatId,
            user: req.user.id
        })

        if (!chat) {
            return res.status(404).json({
                message: "chat not found"
            })
        }
    }

    const effectiveChatId = chatId || chat._id;

    const userMessage = await messageModel.create({
        chat: effectiveChatId,
        content: message,
        role: "user"
    })

    const messages = await messageModel.find({chat: effectiveChatId}) 

    const result = await generateResponse(messages)

    const ai_messages = await messageModel.create({
        chat: effectiveChatId,
        content: result,
        role: "ai",
    })

    console.log(messages)

    res.status(201).json({
        ai_message: result,
        title: title,
        ai_messages
    })
}


export async function getChats(req, res) {
    const id = req.user.id

    const chats = await chatModel.find({ user: id })

    res.status(200).json({
        message: "chats retrive successfully",
        chats
    })
}

export async function getMessages(req, res) {
    const { chatId } = req.params;

    const chat = await chatModel.findOne({
        _id: chatId,
        user: req.user.id
    })

    if(!chat) {
        return res.status(404).json({
            message: "chat not found"
        })
    }

    const messages = await messageModel.find({
        chat: chatId
    })

    res.status(200).json({
        message: "Messages fatch successfully",
        messages
    })
}

export async function deleteChat(req, res) {
    const { chatId } = req.params;

    const chat = await chatModel.findOneAndDelete({
        _id: chatId,
        user: req.user.id
    })

    await messageModel.deleteMany({
        chat: chatId
    })

    if (!chat) {
        return res.status(404).json({
            message: "chat not found"
        })
    }

    res.status(200).json({
        message: "chat deleted successfully"
    })
}