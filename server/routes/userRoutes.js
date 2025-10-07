import express from "express";
import { getPublishedImages, getUser, loginUser, registerUser } from "../controllers/userController.js";
import { protect } from "../middlewares/auth.js";  // yaha hum protect middleware ko import kiye hai 




const userRouter = express.Router();           // yaha hum express.Router se ek naya router create kiye hai => userRouter or iss router mai hum different end point create karenge api ka jo ki route hoga different path ka 

userRouter.post('/register', registerUser)    // yeh /register path pr route create kiye hai 
userRouter.post('/login', loginUser)            // yeh /login path pr route create kiye hai
userRouter.get('/data', protect, getUser)          // yeh /data path pr route create kiye hai jo ki user ka data ko lega and iss route ko protect krne ke liye hum protect middleware use kiye hai 
userRouter.get('/published-images', getPublishedImages)     // yeh /published-images path pr route create kiye hai jo ki user ka data ko lega and jo hume images ko publish kiya tha wo yaha pe show hoga cummunity images wala images yaha pe show hoga.

export default userRouter;