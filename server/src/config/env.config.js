import dotenv from "dotenv"
dotenv.config()



const config =  {

    MONGO_URI : process.env.MONGO_URI,
    ACCESS_TOKEN_SECRET : process.env.ACCESS_TOKEN_SECRET  ,



    REFRESH_TOKEN_SECRET : process.env.REFRESH_TOKEN_SECRET  ,
    
    
    GOOGLE_CLIENT_ID : process.env.GOOGLE_CLIENT_ID  ,

    GOOGLE_CALLBACK_URI : process.env.GOOGLE_CALLBACK_URI  ,
    
    GOOGLE_CLIENT_SECRET : process.env.GOOGLE_CLIENT_SECRET  ,


    FRONTEND_URL : process.env.FRONTEND_URL,
    CLIENT_URLS : process.env.CLIENT_URLS || process.env.FRONTEND_URL,
    NODE_ENV : process.env.NODE_ENV || "development"
}

export default config 