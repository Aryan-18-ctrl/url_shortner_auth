import {Router}  from "express"
import { shortUrlController , getSingleShortUrlController , getAllUrl , deleteUrlController } from "../controller/url.controller.js"
import { authenticate } from "../middlewares/authentication.js"

const router   =  Router()

router.post("/url" ,authenticate, shortUrlController ) ;

router.get("/url/:code" , getSingleShortUrlController ) ; 

router.get("/getall" ,authenticate, getAllUrl) ; 

router.delete("/url/delete/:id" ,  deleteUrlController)

export default router 