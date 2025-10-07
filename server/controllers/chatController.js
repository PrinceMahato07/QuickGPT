
import Chat from "../models/Chat.js"            // yaha hum Chat.js file ko import kiye hai jisse hum chatschema ko use kr paye 


// API Controller for creating a new chat


export const createChat = async (req, res) => {                 //   yeh naya chat create krne ke liye controller function hai 
    try {
        const userId = req.user._id          //   yaha hum user ka id ko access kr rahe hai 

        const chatData = {                  //  userId milne ke baad hum chatData banaye hai jisse user ka chat database mai store hoga 
            userId,
            messages: [],
            name: "New Chat",
            username: req.user.name
        }

        await Chat.create(chatData)         // isse humara chat ka data mongodb mai store ho jayega 
        res.json({success: true, message: "Chat created"})          // yeh message as a response show hoga jab humara new chat create ho jayega tab
    } catch (error) {
        res.json({success: false, error: error.message});
    }
}

//API Controller for getting all chats

export const getChats = async (req, res) => {             //   isse jitne bhi user ka chat hoga sab show hoga user ko         
    try {
        const userId = req.user._id
        const chats = await Chat.find({userId}).sort({updatedAt: -1})

        res.json({success:true, chats})

    } catch (error) {
        res.json({success: false, message: error.message});
    }
}

//API Controller for deleteing a chat

export const deleteChat = async (req, res) => {
    try {
        const userId = req.user._id
        const {chatId} = req.body

        await Chat.deleteOne({_id: chatId, userId})          //  isse chat delete ho jayega     

        res.json({success: true, message: "Chat Deleted"})

    } catch (error) {
        res.json({success: false, message: error.message});
    }
}