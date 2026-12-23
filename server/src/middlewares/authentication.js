import { verifyAccessToken } from "../utils/auth.util.js"



export const authenticate =   (req, res ,  next)=>{


    try {

        const accessToken =  req.headers.authorization?.split(" ")[1]

        if(!accessToken){
            return res.status(401).json({
                messgage:"unauthorized"
            })
        }

        const  decoded  =  verifyAccessToken(accessToken)
req.user =  decoded


next()


        
    } catch (error) {


        return res.status(401).json({
            message:"Invalid or expired token"
        })

        
    }



}