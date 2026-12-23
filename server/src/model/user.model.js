import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      minLength: [3, "Name must be at least 3 characters long"],
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"], 
      unique: true,
      lowercase: true,
      trim: true,
    },
    hashPassword: {
      type: String,
       



      required: function(){

        if(this.googleId){
          return false 
        }

        return true

      } ,

      select: false, // Prevents password hashes from being returned in queries
    },

    refreshToken : {
      type:String ,
      default :null
    },

   googleId: {
  type: String,
  unique: true,
  sparse: true
}

  }
);







const  userModel = mongoose.model("users", userSchema);

export default userModel 



