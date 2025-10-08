// import mongoose from "mongoose";
import Stripe from "stripe";             //  yaha hum Stripe package ko import kiye hai jo hum install kiye thae
import Transaction from "../models/Transaction.js";
import User from "../models/User.js";

export const stripeWebhooks = async (request, response)=> {                    //  yaha hum webhooks ke liye controller function bana rahe hai 

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)          // yaha hum stripe ka secret key ko use kar rahe hai 
    const sig = request.headers["stripe-signature"]                     //  yaha hum stripe signature create kiye hai 

    let event;

    try {
        event = stripe.webhooks.constructEvent(request.body, sig, process.env.STRIPE_WEBHOOK_SECRET)             //  yaha hum stripe ka webhook secret key use kr rahe hai event mai 
    } catch (error) {
        return response.status(400).send(`Webhook Error: ${error.message}`)
    }

    try {
        switch (event.type) {                       //   yaha hum apne event ko check kr rahe hai 
            case "payment_intent.succeeded": {
                const paymentIntent = event.data.object;
                const sessionList = await stripe.checkout.sessions.list({
                    payment_intent: paymentIntent.id,
                })

                const session = sessionList.data[0];
                 
                const {transactionId, appId} = session.metadata;             // hum jo metadata banaye thae usme se  transactionId and appId le rahe hai 

                if(appId === 'quickgpt'){       // agr appId ka value quickgpt milta hai metadata se toh ab hum transaction id ko verify karenge
                    const transaction = await Transaction.findOne({_id: transactionId, isPaid: false}).populate('userId')

                    // Update credits in user account
                    // await User.updateOne({_id: transaction.userId}, {$inc: {credits: transaction.credits}})        // agr transaction id se verify ho jata hai ki payment ho gaya hai toh ab hum user ke acc mai credit dal denge
                    if (transaction.userId) {
                      await transaction.userId.updateOne({ $inc: { credits: transaction.credits } });  // Direct on populated user
                    }
                    // Update credits payment status
                    transaction.isPaid = true;     // and yaha hum payment success hone ke baad uss transaction ko database mai save krwa denge
                    await transaction.save();
                    console.log('Transaction updated successfully:', transactionId);  // Success log add kar debugging ke liye

        
                }else{
                   return response.json({received: true, message: "Ignored event: Invalid app"})
                }
                break;
            }
    
            default:
                console.log("Unhandled event type:", event.type)
                break;
        }
        response.json({received: true})
    } catch (error) {
        console.error("Webhook processing error:", error)
        response.status(500).send("Internal Server Error")
    }
}

