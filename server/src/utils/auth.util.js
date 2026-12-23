
import jwt from "jsonwebtoken"
import config from "../config/env.config.js"
export function generateTokens(id){


    const accessToken =  jwt.sign({id},config.ACCESS_TOKEN_SECRET , {expiresIn:'15m'} )  //  payload ,  secret_Key  ,  expiry
      
    const refreshToken =  jwt.sign({id},config.REFRESH_TOKEN_SECRET , {expiresIn: '7d'} )  //  payload ,  secret_Key  ,  expiry

 return {accessToken ,  refreshToken}


}



export function verifyAccessToken(token){

    const decode = jwt.verify(token ,  config.ACCESS_TOKEN_SECRET) 

    return decode 

 
}


export function verifyRefreshToken(token){
        const decode = jwt.verify(token ,  config.REFRESH_TOKEN_SECRET) 

        return decode


}