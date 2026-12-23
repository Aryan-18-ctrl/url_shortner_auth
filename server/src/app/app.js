import express from  "express"
import authRoutes from  "../routes/auth.routes.js"
import urlRoutes from  "../routes/url.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors";
const app = express()  // server instance
import passport from "../config/passpost.js"
import config from "../config/env.config.js";
import morgan from "morgan";

 
app.use(
  cors({
    origin:config.FRONTEND_URL
,
    credentials: true,
  })
);

app.use(express.json())

app.use(cookieParser())
app.use(passport.initialize());
app.use(morgan("dev"));
app.use("/api/auth" , authRoutes)
app.use("/api" , urlRoutes )



export default app



