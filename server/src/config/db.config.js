import mongoose from "mongoose"
import config from "./env.config.js"

import dns from "node:dns";

dns.setServers([
  "8.8.8.8",
  "8.8.4.4"
]);


const connectDb = async ()=>{

 try {

    await mongoose.connect(config.MONGO_URI)
    console.log(
        "connected to db"
    )
    
 } catch (error) {


    console.log("error in connecting db" , error)
    
 }

}



export default connectDb