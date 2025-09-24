import axios from "axios"
import Chat from "../models/Chat.js"            // yaha hum Chat model ko import kiye hai 
import User from "../models/User.js"           // yaha hum User model ko import kiye hai 
import imagekit from "../configs/imageKit.js"
import openai from '../configs/openai.js'

// Text based AI chat message controller



export const textMessageController = async (req, res) => {
    try {
        const userId = req.user._id

        //Check Credits
        if(req.user.credits < 1){
            return res.json({success: false, message: "You don't have enough credits to use this features"})
        }

        const {chatId, prompt} = req.body

        const chat = await Chat.findOne({userId, _id: chatId})
        chat.messages.push({role: "user", content: prompt, timestamp: Date.now(), isImage: false})

       // yeh yaha hum gemini ko use krne ke liye code gemini ke website se copy kiye hai
        const {choices} = await openai.chat.completions.create({
        model: "gemini-2.0-flash",
        messages: [
            {
               role: "user",
               content: prompt,
            },
        ],
    });         // yaha tak copy paste hai or iske baad hum niche jo ai ka reply ko apne chat mai show krwane ke liye code likhe hai 

     
    const reply = {...choices[0].message, timestamp: Date.now(), isImage: false}      // yeh reply ai se jo aayega uske liye hai usko hum reply mai store kr rahe hai  

    res.json({success: true, reply})  //  yaha hum ai generated message ko show krwa rahe hai as a response 

    chat.messages.push(reply)    // or hum ai ka reply ko apne chat mai show krwa rahe hai 
    await chat.save()     // isse hum uss message ko mongodb mai save krwa rahe hai

    await User.updateOne({_id: userId}, {$inc: {credits: -1}})           // ek bar text response generate ho jayega toh uske baad hum user ke account se 1 credit deduct kr lenge 

    } catch (error) {
        res.json({success:false, message: error.message})
    }
}


// Image generation Message controller // ab yaha se hum image generate krne ke liye message controller banayenge 

export const imageMessageController = async (req, res) => {
    try {
        const userId = req.user._id;
        //Check Credits
        if(req.user.credits <2){
            return res.json({success: false, message: "You don't have enough credits to use this features"})
        }
        const {prompt, chatId, isPublished} = req.body
        //Find Chat
        const chat = await Chat.findOne({userId, _id: chatId})

        // Push user Message
        chat.messages.push({role: "user", content: prompt, timestamp: Date.now(), isImage: false});

        // Encode the prompt
        const encodedPrompt = encodeURIComponent(prompt)

        //Contruct Imagekit AI generation URL
        const generatedImageUrl = `${process.env.IMAGEKIT_URL_ENDPOINT}/ ik-genimg-prompt-${encodedPrompt}/guickgpt/${Date.now()}.png?tr=w-800,h-800`;

        // Trigger generation by fetching from ImageKit
        const aiImageResponse = await axios.get(generatedImageUrl, {responseType: "arraybuffer"})

        //Convert to Base64
        const base64Image = `data:image/png;base64,${Buffer.from(aiImageResponse.data,"binary").toString('base64')}`;

        //Upload to ImageKit Media Library
        const uploadResponse = await imagekit.upload({
            file: base64Image, 
            fileName: `${Date.now()}.png`,
            folder: "quickgpt"

        })

        const reply = {
            role: 'assistant',
            content: uploadResponse.url,
            timestamp: Date.now(), 
            isImage: true,
            isPublished
        }  

        res.json({success: true, reply})

        chat.messages.push(reply)
        await chat.save()

        await User.updateOne({_id: userId}, {$inc: {credits: -2}})


    } catch (error) {
        res.json({ success: false, message:error.message})   
    }
}

