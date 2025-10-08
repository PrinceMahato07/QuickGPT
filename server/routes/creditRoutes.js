import express from "express";
import { getPlans, purchasePlan } from "../controllers/creditController.js";
import { protect } from "../middlewares/auth.js";


const creditRouter = express.Router()            // yaha hum express.Router se ek naya router create kiye hai => creditRouter or iss router mai hum different end point create karenge api ka jo ki route hoga different path ka 

creditRouter.get('/plan', getPlans)             // yeh /plan path pr route create kiye hai jaha hume sara plans show hoga 
creditRouter.post('/purchase', protect, purchasePlan)                 // yeh /purchase path pr route create kiye hai jaha pe payment karenge credits ko purchase krne ke liye and iss route ko protect krne ke liye hum protect middleware use kiye hai 

export default creditRouter;