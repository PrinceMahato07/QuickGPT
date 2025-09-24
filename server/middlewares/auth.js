
import jwt from 'jsonwebtoken'
import User from '../models/User.js';          //  yaha hum user model ya collection bolo usko import kiye hai 


export const protect = async (req, res, next) => {                // yeh hum protect middleware function bana rahe hai jo ki humare route ko protect karega and sirf authenticated user ko access milega iss route ka 
    let token = req.headers.authorization;

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)            // yeh jwt token ko decode krne ke liye hai
        const userId = decoded.id;                                                  // iss token se hume user id mil jayega 

        const user = await User.findById(userId)                                // and iss user id se hum user model se user ko dhundhenge
        
        if(!user){
            return res.json({ success:false, message:"Not authorized, user not found"});           // agr user nhi milta hai toh hum yeh response show krwayenge
        }

        req.user = user;            // agr user mil gaya toh hum usko req.user mai save krwa denge
        next()
    } catch (error) {
        res.status(401).json({message: "Not authorized, token failed"})
    }
}


