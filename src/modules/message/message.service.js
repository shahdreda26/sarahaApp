import { db_service } from "../../db/db.service.js"
import { userModel } from "../../db/models/user.model.js"
import { messageModel } from "../../db/models/message.model.js"


export const sendMessage = async (req, res, next) => {
    const { content, userId } = req.body

    const user = await db_service.find_by_id({
        model: userModel,
        id: userId
    })

    if (!user) {
        throw new Error("user not exist");
    }

    arr = []
    if (req.files.length) {
        for (const file of req.files) {
            arr.push(file.path)
        }
    }

    const message = await db_service.create({
        model: messageModel,
        data: {
            content,
            userId: user._id,
            attachments: arr
        }
    })

    successResponse({ res, status: 201, data: message })
}

export const getMessage = async (req, res, next) => {
    const { messageId } = req.params
    const message = await db_service.find_one({
        model: messageModel,
        filter: {
            _id: messageId,
            userId: req.user._id
        }
    })
    if (!message) {
        throw new Error("message not exist or not auth");
    }
    successResponse({ res, status: 200, data: message })
}

export const getMessages = async (req, res, next) => {

    const messages = await db_service.find({
        model: messageModel,
        filter: {
            userId: req.user._id// after merge --> req.params.userId
        }
    })

    successResponse({ res, status: 200, data: messages })
}

