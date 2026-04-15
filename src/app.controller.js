import express from "express";
import { connectionDb } from "./db/connection_db.js";
import { userRouter } from "./modules/users/user.controller.js";
import { Port, white_list } from "../config/config.service.js"
//import { redis_client, redis_connect } from "./db/redis/redis.connect.js";
import cors from "cors"
import helmet from "helmet";
import { rateLimit } from "express-rate-limit"


const app = express();
const port = Port;

export const bootstrap = async () => {

    const limiter = rateLimit({   // للسيرفر فى وقت معين request يوزر يقدر يبعت كام 

        windowMs: 60 * 5 * 1000, // ليك 3 request كل 5 دقايق
        limit: 3,// number of request
        message: "Game Over",
        statusCode: 400,
        requestPropertyName: "rate_limit",// بعمل key in req بيقولى استخدمت اد ايه من عدد المحاولات وفاضلى  اد ايه 
        handler: (req, res, next) => {// overwrite on message , statusCode
            return req.status(401).json({ message: "Game Over" })
        },
        legacyHeaders: false,//عشان ميظهرش فى pm عدد الrequest وعدد الى فاضل وكدا
        //skipFailedRequests:true, // مش بيحسب الى فشل 
        //skipSuccessfulRequests:true
    })


    var corsOptions = {
        origin: function (origin, callback) {
            if ([...white_list, undefined].includes(origin)) {// [...,undefined] عشان اقدر اعدى ال postman
                callback(null, true)
            }
            callback(new Error("not allow for cors"))
        }
    }
    app.use(cors(corsOptions), limiter)

    app.use("/uploads", express.static("uploads"))// "config - image - html -..." زى <--"path as relative path" url عشان اقدر اتعامل معاها كانها apis بستخدمها مع الحاجات الثابته الى موجوده على الجهاز عندى يعنى الى ملهاش  
    //واتعامل معاه uploads ادخل جوه فولد ال /uploadsهنا بقوله اى حاجه على 
    app.use(express.json());//multer انا مش بستخدم فيها الapis الاول طب انا هخليه ليه لان عندى body بيهندل الداتا الى جايه من الmulter لان multer ممكن الغيه فى وجود ال 

    app.use(helmet())//secure بقوله خلى المتصفح حذر شويه فى التعامل مع الابلكيشن & بخليه يعرض حاجات ويخفى حاجات فبحاول اخليه  

    app.use("/users", userRouter);

    app.get("/", (req, res) => {
        res.json("welcom to saraha app");
    });

    await connectionDb();
    //await redis_connect();

    app.use((err, req, res, next) => {//global error
        res.status(err.cause || 500).json({ message: err.message, stack: err.stack });//err.cause-->status code  بتدينى رقم ال 
    });
    app.listen(port, () => {
        console.log(`app running on port ${port}`);
    });
}