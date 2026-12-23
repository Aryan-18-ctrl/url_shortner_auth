import { Router } from "express";
import { registerControlller ,loginController , getMeController , refreshController , logOutController ,  } from "../controller/auth.controller.js";

import { registerValidation , loginValidation } from "../../validator/auth.validatior.js";

import userModel from "../model/user.model.js";
import passport from "../config/passpost.js";
import { generateTokens } from "../utils/auth.util.js";

const router = Router();

// register 


router.post("/register" ,registerValidation, registerControlller);

// login
router.post("/login" , loginValidation , loginController)

//  /me
 

router.get("/me" ,  getMeController)


//  / /refresh



router.post("/refresh" , refreshController)

// 

router.post("/logout" , logOutController)
export default router



//  Google auth routes

// Steps 1–2: start the flow → Passport redirects to Google


router.get("/google" , passport.authenticate("google",
     { scope: ["profile", "email"] ,
        
        session: false
})
    )

    // Steps 6–15: Google sends the user back with ?code=

router.get("/google/callback" , 
   passport.authenticate("google",
    
    { failureRedirect: "/" , 
    session: false }
)
        , async  (req, res)=>{
        
        
        const user = req.user
 const name =  user.displayName
 const email =  user?.emails[0]?.value
 const googleId =  user.id

        
    
                const isUserExist = await userModel.findOne({googleId});
        
                if(isUserExist){
        
                    const { accessToken, refreshToken }  = generateTokens(isUserExist._id);
        
        await userModel.findByIdAndUpdate(
            isUserExist._id,
            { refreshToken }
        );
        
         res.cookie("refreshToken",refreshToken , {httpOnly : true}) ;

         
        

             return res.redirect(302 , "http://localhost:5173/main/dashboard")

             
                           


        }

        
         const newUser = await userModel.create({name  , email , googleId}) 
        
         let { accessToken, refreshToken }  = generateTokens(newUser._id);
        
         await userModel.findByIdAndUpdate(
            newUser._id,
            { refreshToken }
        );
        
        res.cookie("refreshToken",refreshToken , {httpOnly : true}) ;
        
        return res.redirect(302 , "http://localhost:5173")  
        
                }
         
        
         
    )