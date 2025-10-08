import express from "express";
import { createChat, deleteChat, getChats } from "../controllers/chatController.js";
import { protect } from "../middlewares/auth.js";

const chatRouter = express.Router();        // yaha hum express.Router se ek naya router create kiye hai => chatRouter or iss router mai hum different end point create karenge api ka jo ki route hoga different path ka

chatRouter.get('/create', protect, createChat)         //  yaha hum /create pe naya route banaye hai.  // and createChat function ko use kiye hai jo ki controllers folder ke chatController.js file mai controller function banaye thae and isko protect krne ke liye protect middleware bhi use kiye hai 
chatRouter.get('/get', protect, getChats)                //  yaha hum /get pe naya route banaye hai.  // and getChats function ko use kiye hai jo ki controllers folder ke chatController.js file mai controller function banaye thae and isko protect krne ke liye protect middleware bhi use kiye hai
chatRouter.post('/delete', protect, deleteChat)            //  yaha hum /delete pe naya route banaye hai.  // and deleteChat function ko use kiye hai jo ki controllers folder ke chatController.js file mai controller function banaye thae and isko protect krne ke liye protect middleware bhi use kiye hai

export default chatRouter;

