
import urlModel from "../model/url.model.js"
import { generateShortCode } from "../utils/url.utils.js" 

export const shortUrlController = async (req , res) =>{

    try {

        const {longUrl} = req.body 
        
    if(!longUrl){
        return res.status(400).json({
            error:"please enter url "
        })
    }


    if(!longUrl.startsWith("http://") == true && !longUrl.startsWith("https://") == true ){
            return res.status(400).json({
            error:"please enter valid url"
        })
    }

        if(longUrl.length>2048){

        return res.status(400).json({
            error:"url too long"
        })
    }

      const {id} =  req.user


        const  url  = await urlModel.create({longUrl , shortCode : generateShortCode()  , userId:id })

        return res.status(201).json({
            message:"url shortened sucessfully" ,
      data:{
        longUrl : url.longUrl ,
        count:url.clickCount,
        code:url.shortCode
        

      }
            
        })

        
    } catch (error) {

        console.log(error)

        return res.status(500).json({
            message:"Internal server error"
        })
        
    }



}


export const getSingleShortUrlController = async (req, res)=>{

    try {

        const {code} =  req.params

        if(!code){
            return res.status(404).json({
                error:"Invalid url"
            })
        }

        const url =  await urlModel.findOne({shortCode:code})

        if(!url){
            return res.status(404).json({
                error:"url not found"
            })
        }
        

await urlModel.findByIdAndUpdate(
  url._id,
  {
    $inc: { clickCount: 1 }
  }
);
return res.redirect(302, url.longUrl);



    } catch (error) {

        console.log(error.message)
  return res.status(500).json({
    message:"Internal server error"
  })        
    }


}



export const getAllUrl =  async (req , res) =>{

    try {
  const {id} =  req.user

  const urls=  await urlModel.find({userId:id})

        return res.status(200).json({
            message:"urls fetched successfully"  ,
            
            urls
        })
    } catch (error) {

        console.log(error)

        return res.status(500).json({
            messsage:"Internal server error"
        })
        
    }

}


export const deleteUrlController = async(req,res)=>{ 


try {
    
     const {id} =  req.params

    if(!id){

        return res.status(400).json({
            error:"unable to delete url"
        })

    }

    const deletedUrl = await urlModel.findByIdAndDelete({ _id: id })

if(!deletedUrl){
    return res.status(404  ).json({
        error:"url not found"
    })
}

    res.status(200).json({
        message:"url deleted successfuly" , 
        deletedUrl
    })


} catch (error) {
      console.log(error)

    return res.status(500).json({
        error:"Internal server error"
    })

    
}
    

 }





