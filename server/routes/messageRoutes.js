import express from 'express';
import { protect } from '../middlewares/auth.js';
import { imageMessageController, textMessageController } from '../controllers/messageController.js';


const messageRouter = express.Router()               // yaha hum express.Router se ek naya router create kiye hai => messageRouter or iss router mai hum different end point create karenge api ka jo ki route hoga different path ka

messageRouter.post('/text', protect, textMessageController)             //  yaha hum /text pe naya route banaye hai.  // and textMessageController function ko use kiye hai jo ki controllers folder ke chatController.js file mai controller function banaye thae and isko protect krne ke liye protect middleware bhi use kiye hai 
messageRouter.post('/image', protect, imageMessageController)           //  yaha hum /image pe naya route banaye hai.  // and imageMessageController function ko use kiye hai jo ki controllers folder ke chatController.js file mai controller function banaye thae and isko protect krne ke liye protect middleware bhi use kiye hai 

export default messageRouter;