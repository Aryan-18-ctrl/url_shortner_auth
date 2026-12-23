import app from "./app/app.js"
import connectDb from "./config/db.config.js"

await connectDb()

const port = process.env.PORT || 3000;

app.listen(port, ()=>{

    console.log(`server is running on port ${port}`)
})