import { Router } from " express";
import { multer_local } from "../../common/middleware/multer.js"
import { validation } from "../../common/middleware/validation.js"
import * as ms from "./message.service.js"
import * as mv from "./message.validation.js"
import { multer_mimetype } from "../../common/enum/multer.enum.js"
import { authentication } from "../../common/middleware/authentication.js"

export const messageRouter = Router({ mergeParams: true })

messageRouter.post("/send",
     multer_local({ custom_path: "message", custom_type: multer_mimetype.image }).array("attachments", 3),
     validation(mv.sendMessageSchema),
     ms.sendMessage)

messageRouter.get("/get_message/:id",
     authentication,
     validation(mv.getMessageSchema),
     ms.getMessage)


messageRouter.get("/get_messages",
     authentication,
     ms.getMessages)
