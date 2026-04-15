import { EventEmitter } from "node:events";
import { emailEnum } from "../../enum/email.enum";

export const eventEmitter = new EventEmitter()//backgroundلسه شغال فى ال email,password عشان اليوزر يحس ان الابلكيشن معاه شغال بسرعه يعنى ابعتله ان اوك وتمام لاكن تاكيد ال

eventEmitter.on(emailEnum.confirmEmail, async (fn) => {
    await fn() //function 
})