import mongoose from "mongoose"


const urlSchema =  new mongoose.Schema({

    longUrl:{
        required:true,
        type:String,

    },
    shortCode:{
        type:String ,
        required :true
    } ,

    clickCount:{
        type:Number ,

        default:0
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User"
    }
},
  { timestamps: true }


)

const urlModel  =  mongoose.model("urls" , urlSchema)

export default urlModel