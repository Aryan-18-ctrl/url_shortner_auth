import userModel from "../model/user.model.js"
import bcrypt from "bcryptjs"
import { generateTokens } from "../utils/auth.util.js"
import { verifyAccessToken , verifyRefreshToken } from "../utils/auth.util.js"

// register controller

export const registerControlller =  async (req , res)=>{


try {
        const {name , email , password} =  req.body

        const isExists =  await userModel.findOne({email})

        if(isExists){
           return res.status(409).json({
                  message: "Email already exists"
            });    
        
        }


        const user = await userModel.create({name , email , hashPassword : await bcrypt.hash(password , 10)})  
        


        return res.status(201).json({
        message:"user registered successfully" ,

        data:{
                user : {
                        name:user.name , 
                        email:user.email , 
                        id:user.id
                }
        } })

    
} 
catch (error) {

  console.log("ERROR CODE:", error.code);
  console.log("ERROR KEY:", error.keyValue);
  console.log("ERROR MESSAGE:", error.message);

  if (error.code === 11000) {
    return res.status(409).json({
      message: `Duplicate value: ${JSON.stringify(error.keyValue)}`
    });
  }

  return res.status(500).json({
    message: "Internal server error"
  });
}


}

// login controller


export const loginController =  async (req , res)=>{


        try {

                const {email , password} =  req.body
 
  
const user = await userModel
  .findOne({ email })
  .select("+hashPassword");


                if(!user){
                        return res.status(401).json({
                                message:"Invalid email or password"
                        })
                }


            
                if(!user.hashPassword){
                        return res.status(401).json({
                                message:"Invalid email and password"
                        })
                }

  const validatePassword = await  bcrypt.compare(password ,  user.hashPassword) ;

  if(!validatePassword){ 

 return res.status(401).json({
                                message:"Invalid email or passwprd"
                        })  
                }

const {accessToken ,  refreshToken} = generateTokens(user._id)

await userModel.findByIdAndUpdate(
    user._id,
    { refreshToken }
);

 res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000
 });

 return res.status(200).json({
        message:"user logged in" , 

        data:{
                email:user.email , 
                id:user._id


        } , 
        accessToken

 })


                
        } catch (error) {
                                console.log(error)

 return res.status(500).json(

        
        {
                        message:"Internal server error" , 
                })

                
        }

}

// get me controller

export const getMeController = async (req , res)=>{

        try {

                const accessToken = req.headers.authorization?.split(" ")[1];


        if(!accessToken){
                return res.status(401).json({
                        message:"unauthorized , token not found" ,
                          code: "TOKEN_MISSING",

                })
        }


        

    const decoded = verifyAccessToken(accessToken)


      
  const user = await userModel.findById(decoded.id)

  if (!user) { 
    return res.status(404).json({
        message: "User not found"
    });
}

  return res.status(200).json({
        message:"user fetched successfully" ,

        data:{
                name:user.name , 
                email:user.email ,
                id : user._id
        }
  })

                
        } catch (error) {
  if (error.name === "TokenExpiredError") {
    return res.status(401).json({
      message: "Access token expired",
      code: "TOKEN_EXPIRED",
    });
  }

  return res.status(401).json({
    message: "Invalid access token",
    code: "TOKEN_INVALID",
  });
}

}


// refresh token controller

export const refreshController = async (req, res) =>{

        try {

                const refreshTokens  =  req.cookies.refreshToken 

               
 
                if(!refreshTokens){
                        return res.status(401).json({
                                message:"unauthorized , token not found"
                        })
                }


                const {id}  =  verifyRefreshToken(refreshTokens);


                const user  = await userModel.findById(id)
                if(!user){
                        return res.status(404).json({
                                message:"user not found"
                        })
                }

                
              if (user.refreshToken !== refreshTokens) {

    user.refreshToken = null;
    await user.save();

    return res.status(401).json({ 
        message: "unauthorized" 
    });
}


const { accessToken } = generateTokens(user._id);

// Keep the refresh token stable during refreshes. Rotating it here can race

// concurrent requests and falsely look like refresh-token reuse. 

res.cookie("refreshToken", refreshTokens, {
    httpOnly: true,
    secure: false, // localhost HTTP
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
});

return res.status(200).json({
        message:"token refreshed successfully" , 
        accessToken 
})

                
        } catch (error) {
                
                console.log(error)
                return res.status(401).json({
                        message:"Invalid or expired token"
                })
        }

}  



// logout controller


export const logOutController = async (req , res)=>{

        try {

   const  token = req.cookies?.refreshToken

   if(!token){
        return res.status(201).json({
                message:"logged out"
        })
   }

  const { id } = verifyRefreshToken(token);
  await userModel.findByIdAndUpdate(id, { refreshToken: null });

res.clearCookie("refreshToken", {
  httpOnly: true,
  secure: false,
  sameSite: "lax"
});

return res.status(201).json({
        message:"logged out"
})

                
        } catch (error) {
                res.clearCookie("refreshToken", {
                        httpOnly: true,
                        secure: false,
                        sameSite: "lax"
                });
                return res.status(201).json({
                        message:"logged out"
                })
                
        }
}







