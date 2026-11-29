import axios from "axios"
import Chat from "../models/Chat.js"            // yaha hum Chat model ko import kiye hai 
import User from "../models/User.js"           // yaha hum User model ko import kiye hai 
import imagekit from "../configs/imageKit.js"
import openai from '../configs/openai.js'

// Text based AI chat message controller



export const textMessageController = async (req, res) => {           // yeh controller function banaye hai taki AI based message response ko receive kare
    try {
        const userId = req.user._id               //   yaha hum userId ko access kr rahe hai

        //Check Credits                     
        if(req.user.credits < 1){                // yaha hum check kr rahe hai kya user ke pas credits 1 se kam hai. Or agr kam hai toh image generate nhi ho payega yeh response bhej rahe hai 
            return res.json({success: false, message: "You don't have enough credits to use this features"})
        }

        const {chatId, prompt} = req.body       //   yaha hum chatid and prompt ko likhe hai kyu ki jo text response aayega AI se wo isshe particular chatID mai show hoga jo prompt se generate hoga

        const chat = await Chat.findOne({userId, _id: chatId})   // yaha hum uss particular ChatId ko dhundh rahe hai 
        chat.messages.push({role: "user", content: prompt, timestamp: Date.now(), isImage: false})       // and  yaha hum text response show krwa rahe hai jo prompt se generate hoga


       // yeh yaha hum gemini ko use krne ke liye code gemini ke website se copy kiye hai or isko likhe hai taki hum apna prompt iss openai mai bhej sake or response le sake 
        const {choices} = await openai.chat.completions.create({
        model: "gemini-3.5-flash-lite",
        messages: [
            {
               role: "user",
               content: prompt,
            },
        ],
    });         // yaha tak copy paste hai or iske baad hum niche jo ai ka reply ko apne chat mai show krwane ke liye code likhe hai 

     
    const reply = {...choices[0].message, timestamp: Date.now(), isImage: false}      // yeh reply ai se jo aayega uske liye hai usko hum reply mai store kr rahe hai  

    res.json({success: true, reply})  //  yaha hum ai generated message ko show krwa rahe hai as a response. reply mai store kiye thae AI generated response ko or yaha hum as a response uss text ko show krwa rahe hai  

    chat.messages.push(reply)    // or hum ai ka reply ko apne chat mai show krwa rahe hai 
    await chat.save()     // isse hum uss message ko mongodb mai save krwa rahe hai

    await User.updateOne({_id: userId}, {$inc: {credits: -1}})           // ek bar text response generate ho jayega toh uske baad hum user ke account se 1 credit deduct kr lenge   //  yaha inc ka matlab hai incremental

    } catch (error) {
        res.json({success:false, message: error.message})
    }
}


// Image generation Message controller  

export const imageMessageController = async (req, res) => {        // ab yaha  hum image generate krne ke liye  controller function banaye hai 
    try {
        const userId = req.user._id;              //   yaha hum userId ko access kr rahe hai
        //Check Credits
        if(req.user.credits <2){            // yaha hum check kr rahe hai kya user ke pas credits 2 se kam hai. Or agr kam hai toh image generate nhi ho payega yeh response bhej rahe hai 
            return res.json({success: false, message: "You don't have enough credits to use this features"})
        }
        const {prompt, chatId, isPublished} = req.body         //  agr user ke pas 2 se jada credits hai toh prompt se image generate hoga toh iske liye hum req.body se hum chatId ko dhundhenge
        //Find Chat
        const chat = await Chat.findOne({userId, _id: chatId})        //  yaha hum chatId ko dhundh rahe hai jisme hume image response milega AI se

        // Push user Message
        chat.messages.push({role: "user", content: prompt, timestamp: Date.now(), isImage: false});        //  yaha  user jo prompt dala hai wo message ko show krwa rahe hai with date.

        // Encode the prompt
        const encodedPrompt = encodeURIComponent(prompt)     //  yaha pe prompt ko encode kr rahe hai 

        //Contruct Imagekit AI generation URL
        const generatedImageUrl = `${process.env.IMAGEKIT_URL_ENDPOINT}/ik-genimg-prompt-${encodedPrompt}/quickgpt/${Date.now()}.png?tr=w-800,h-800`;    

        // // Trigger generation by fetching from ImageKit
        // const aiImageResponse = await axios.get(generatedImageUrl, {responseType: "arraybuffer"})

        let aiImageResponse
        let type = ""

        for (let i = 0; i < 12; i++) {
            aiImageResponse = await axios.get(generatedImageUrl, {responseType: "arraybuffer"})
            type = aiImageResponse.headers["content-type"] || ""
            console.log("ImageKit:", type)
            if (type.startsWith("image/")) break
            await new Promise(r => setTimeout(r, 5000))
        }

        if (!type.startsWith("image/")) {
            return res.json({success: false, message: "Image ready nahi hui, dobara try karo"})
        }

        //Convert to Base64
        const base64Image = `data:image/png;base64,${Buffer.from(aiImageResponse.data,"binary").toString('base64')}`;           // yaha hum convert kr rahe hai image ko jo ki response se arraybuffer ke form mai aarah atha uske base64 mai convert kr rahe hai

        //Upload to ImageKit Media Library
        const uploadResponse = await imagekit.upload({              //   yaha hum apne image
            file: base64Image, 
            fileName: `${Date.now()}.png`,
            folder: "quickgpt"

        })

        const reply = {                            //  yaha  hum reply mai jo ai ka response store tha usko hum show krwane ke liye yeh likhe hai jisme hum date show krwayenge and image show karwayenge
            role: 'assistant',
            content: uploadResponse.url,
            timestamp: Date.now(), 
            isImage: true,
            isPublished
        }  

        res.json({success: true, reply})          //  yaha hum image show krwa rahe hai as a response

        chat.messages.push(reply)             //  yaha hum apne chat ko update kr rahe hai database mai 
        await chat.save()

        await User.updateOne({_id: userId}, {$inc: {credits: -2}})           //  yaha hum 2 credit deduct kr rahe hai user se jab wo image generate krwayega 


    } catch (error) {
        res.json({ success: false, message:"Monthly Image generation limit has reached, Please use this feature after sometime, But you can still use Text generation feature. ThankYou for Understanding."})   
    }
};

