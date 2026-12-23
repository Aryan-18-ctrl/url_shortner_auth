import express from  "express"
import authRoutes from  "../routes/auth.routes.js"
import urlRoutes from  "../routes/url.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors";
const app = express()  // server instance
import passport from "../config/passpost.js"
import config from "../config/env.config.js";
import morgan from "morgan";

const allowedOrigins = (config.CLIENT_URLS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

if (config.FRONTEND_URL && !allowedOrigins.includes(config.FRONTEND_URL)) {
  allowedOrigins.push(config.FRONTEND_URL);
}

allowedOrigins.push("http://localhost:5173");

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Origin not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));



app.use(express.json())

app.use(cookieParser())
app.use(passport.initialize());
app.use(morgan("dev"));
app.use("/api/auth" , authRoutes)
app.use("/api" , urlRoutes )



export default app



