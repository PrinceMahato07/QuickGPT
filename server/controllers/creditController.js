import Transaction from "../models/Transaction.js"
import Stripe from 'stripe'               //    yaha hum jo stripe package ko install kiye thae usko import kr rahe hai  


const plans = [                              //   yeh credits purchase karne ka plans define kiye hai 
    {
        _id: "basic",
        name: "Basic",
        price: 19,
        credits: 100,
        features: ['100 text generations', '50 image generations', 'Standard support', 'Access to basic models']
    },
    {
        _id: "pro",
        name: "Pro",
        price: 29,
        credits: 500,
        features: ['500 text generations', '200 image generations', 'Priority support', 'Access to pro models', 'Faster response time']
    },
    {
        _id: "premium",
        name: "Premium",
        price: 39,
        credits: 1000,
        features: ['1000 text generations', '500 image generations', '24/7 VIP support', 'Access to premium models', 'Dedicated account manager']
    }
]


// API Controller for getting all plans

export const getPlans = async (req, res) => {             // yeh API controller hai jise sare plans ka details hum show karwayenge jo hum yaha upar define kiye hai 
    try {
        res.json({success: true, plans})
    } catch (error) {

        res.json({success: false, message: error.message})
    }
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)              //         yaha hum stripe se jo secret key likhe thae .env file mai usko use kr rahe hai  



//  API Controller for purchasing a plan

export const purchasePlan = async (req, res) => {                       // yeh API controller hai jise hum credit plans ko purchase kr payenge 
    try {
        const { planId } = req.body              //   yaha hum planId ko access kr rahe hai 
        const userId = req.user._id              //   yaha hum userId ko access kr rahe hai
        const plan = plans.find(plan => plan._id === planId)              //    yaha isse hum jo plan select karenge purchase ke liye wo particular plan dhundh ke apne planId mai dal denge

        if(!plan){
            return res.json({success: false, message: "Invalid plan"})                    //  agr humara yeh 3 plans mai se koi select nhi hua hoga toh yeh response bhejenge
        }

        // Create new Transaction

        const transaction = await Transaction.create({               //  agr hume plan mil gaya jo hum select kiye thae toh uske baad hum plan ko purchase krne ke liye transaction model ko call karke transaction karenge
            userId: userId,
            planId : plan._id,
            amount: plan.price,
            credits: plan.credits,
            isPaid: false
        })


        const {origin} = req.headers;        // yeh hum yaha pe frontend se connect kr rahe hai toh uska url ko access krke liye hai 
        
        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                price_data: {
                    currency: "usd",
                    unit_amount:plan.price * 100,
                    product_data: {
                        name:plan.name
                    }
                },
                quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${origin}/loading`,              // payment success hone ke baad frontend ke /loading route pe hum pohoch jayenge 
            cancel_url:  `${origin}`,
            metadata:  {transactionId: transaction._id.toString(), appId: 'quickgpt'},             //  yaha hum transactionId ko le rahe hai taki hum transaction ko verify kr paye            
            expires_at: Math.floor(Date.now() / 1000) + 30 *60,  // Expires in 30 minutes yeh payment ka timing
            });

            res.json({success: true, url: session.url})

    } catch (error) {

        res.json({success: false, message: error.message})
    }
}