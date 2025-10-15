 import express from "express"
import { logout, signIn, signUp } from "../controllers/auth.controller.js"

 const authRouter=express.Router()

 authRouter.post ("/signup",signUp)
 authRouter.post ("/signin",signIn)
 authRouter.get ("/signout",logout)


 export default authRouter