import { Router } from "express";
import { registerControlller ,loginController , getMeController , refreshController , logOutController ,  } from "../controller/auth.controller.js";

import { registerValidation , loginValidation } from "../../validator/auth.validatior.js";

import userModel from "../model/user.model.js";
import passport from "../config/passpost.js";
import { generateTokens } from "../utils/auth.util.js";
import config from "../config/env.config.js";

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


router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/",
    session: false
  }),
  async (req, res) => {
    try {
      const user = req.user;
      const name = user.displayName;
      const email = user?.emails[0]?.value;
      const googleId = user.id;

      let existingUser = await userModel.findOne({ googleId });

      if (!existingUser) {
        existingUser = await userModel.create({
          name,
          email,
          googleId
        });
      }

      const { refreshToken } = generateTokens(existingUser._id);

      await userModel.findByIdAndUpdate(
        existingUser._id,
        { refreshToken }
      );

  res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: config.NODE_ENV === "production",
  sameSite: config.NODE_ENV === "production" ? "none" : "lax",
  path: "/"
});


return res.redirect(
  `${config.FRONTEND_URL}/main/dashboard`
);

    } catch (error) {
      console.log("Google callback error:", error);
      return res.status(500).json({
        message: "Internal server error",
      });

       
    }
  }
);
