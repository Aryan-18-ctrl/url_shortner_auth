import {body , validationResult} from "express-validator"

export const registerValidation = [
    body("name")
        .notEmpty()
        .withMessage("Name is required").bail()
        .isLength({ min: 3 })
        .withMessage("Name must be at least 3 characters").bail(),

    body("email")
        .notEmpty()
        .withMessage("Email is required").bail()
        .isEmail()
        .withMessage("Please enter a valid email").bail(),

    body("password")
        .notEmpty()
        .withMessage("Password is required").bail()
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters").bail() ,


 (req,res , next)=>{ 
 
     const errors = validationResult(req)
 
     if(!errors.isEmpty()){
 
         return res.status(400).json({
             message:"Inavlid request" ,
 
             errors :errors.array()
         })
 
 
     }
 
     next()
 }
 

];

export const loginValidation = [
    body("email")
        .notEmpty()
        .withMessage("Email is required")
        .bail()
        .trim()
        .isEmail()
        .withMessage("Please enter a valid email"),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .bail()
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters")
        .bail()
        .isAlphanumeric()
        .withMessage("Password must contain only letters and numbers") ,

        (req , res , next)=>{

            const errors = validationResult(req)

            if(!errors.isEmpty()){
                return res.status(400).json({
                    message:"Invalid request" ,
                    errors : errors.array()
                })
            }

            next()


        }
];