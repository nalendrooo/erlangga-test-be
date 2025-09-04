import express from "express";
import { publicRouter } from "../routes/route";
import { errorHandler } from "../middleware";
import cors from "cors";

export const web = express()

web.use(express.json())
web.use(cors({
    origin: "http://localhost:3000",
}))
web.use(publicRouter)
web.use('/assets', express.static('public/assets/image-products'))
web.use(errorHandler)