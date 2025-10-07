import mongoose from "mongoose";

const ChatSchema = new mongoose.Schema({                      //   yeh hum new chat ke liye schema define kr rahe hai 
    userId : {type: String, ref: 'User', required:true},
    username : {type: String, required: true},
    name: {type: String, required: true},
    messages: [
        {
            isImage: {type: Boolean, required: true},
            isPublished: {type: Boolean, default: false},           //   isse yeh hoga ki jab tak hum isPublished ko true nhi karenge tab tak jo image generate hoga wo community mai jake save nhi hoga toh isko true krne ke liye ek checkbox hai usko tick karenge toh yeh true ho jayega 
            role: {type: String, required: true},
            content: {type: String, required: true},                 // yeh AI generated response ke liye hai 
            timestamp: {type: Number, required: true},              // isshe hum timestamp dikhayenge 
        }
    ]
}, {timestamps: true})                   //  isse apne aap time store ho jayega ki kab chat create hua tha

const Chat = mongoose.model('Chat', ChatSchema)              //   yaha hum ChatSchema ke liye => Chat nam ka model banaye hai 

export default Chat;