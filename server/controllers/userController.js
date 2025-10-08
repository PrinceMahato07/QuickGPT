import User from "../models/User.js";          // yaha hum user model ko import kiye hai taki hum yaha pe user schema ko use kr paye
import jwt from 'jsonwebtoken';          // yeh hum jsonwebtoken ko import kiye hai  
import bcrypt from "bcryptjs";
import Chat from "../models/Chat.js";


//Generate JWT yeh token ka secret code hum => .env file mai likhe hai 
const generateToken = (id)=> {
    return jwt.sign({id}, process.env.JWT_SECRET,{
        expiresIn: '30d'
    })
}        // yaha hum token ko generate krwa rahe hai 

// API to register user.   // user ke registration ke liye controller function bana rahe hai 


export const registerUser = async (req, res)=> {      // yeh user registration ke liye function hai 
    const {name, email, password} = req.body;           //  yaha hum name email and password hum jo enter karenge form fillup ke time toh waha se yeh data ko lega means ki req.body se yeh sara data lega 

    try{
        const userExists = await User.findOne({email})           // yaha hum dekh rahe hai ki agr user already exist krta hai toh hum uska  emial ko find karenge  
        if(userExists){
            return res.json({success: false, message: "User already exists"})   // or user mil gaya toh yeh success wala message show kar denge 
        }

        const user = await User.create({name, email, password})         // or nhi toh yeh sab data ko leke naya user create kr denge 

        const token = generateToken(user._id)          // yaha hum generatetoken function ko use kiye hai and user ka id auto generate hoga mongodb se or phir hume token milega toh hum uss token ko as a response send kar denge json ko niche likhe hai response wala line
        res.json({success: true, token})
    } catch(error) {
        return res.json({success: false, message: error.message })
    }
}          // abhi tak hum user ka registration ke liye controller function likhe thae. //  ab hum token generate karwayenge taki ek bar user account bana liya hai toh wo agli bar login krle. or yeh token ko generate krne ke liye hum json web token package ko use karenge  toh uske liye hum => .env file mai jake ek secret code likhenge uske baad usko hum iss file mai import kr lenge and use karenge function ko 


// API to login user  . And ab hum user ke login ke liye controller function banaynege
 
export const loginUser = async (req, res)=> {      // yeh user login ke liye function hai 
    const {name, email, password} = req.body;           //  yaha hum name email and password hum jo enter karenge form fillup ke time toh waha se yeh data ko lega means ki req.body se yeh sara data lega 

    try {
        const user = await User.findOne({email})           // yaha hum dekh rahe hai ki agr user already exist krta hai toh hum uska  email ko find karenge 
        if(user){
            const isMatch = await bcrypt.compare(password, user.password)               // yaha agr user mil jata hai toh uss user ka password ko match krwa rahe hai 

            if(isMatch){
                const token = generateToken(user._id);         // agr password match ho jata hai toh token generate kareneg taki user login ho jaye 
                return res.json({success: true, token})
            }
        } 
        return res.json({success: false, message: "Invalid email or password"})               // in case user kuch galat dalta hai email ya password toh yeh show karwayenge 
    } catch (error) {
        return res.json({success: false, message: error.message })
    }
}    


// API to get user data from user. yaha hum user se data lene ke liye controller function banaye hai 
export const getUser = async (req, res)=> {      // yeh user ka data lene ke liye function hai 
    try {
        const user = req.user;
        return res.json({success: true, user})  
    } catch (error) {
        return res.json({success: false, message: error.message })

    }
}


// API to get published images

export const getPublishedImages = async (req, res) => {
    try {
        const publishedImageMessages = await Chat.aggregate([               // hum jo chat model banaye thae usko yaha use kr rahe hai 
            {$unwind: "$messages"},             //   isse hum chat model se messages ko nikal rahe hai
            {
                $match: {
                    "messages.isImage": true,
                    "messages.isPublished": true
                }
            },    
            {
                $project: {
                    _id: 0,
                    imageUrl: "$messages.content",
                    userName: "$username"
                }
            }
        ])

        res.json({ success: true, images: publishedImageMessages.reverse()})
    } catch (error) {
        return res.json({ success: false, message:error.message})   
    }
}
