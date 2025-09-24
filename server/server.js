import express from 'express'
import 'dotenv/config'         // isko import kiye hai taki hum environment variable ko use kr sake
import cors from 'cors'
import connectDB from './configs/db.js'          //  yaha hum import kiye hai connectDB function ko jo ki => db.js file mai likhe hai and isko likhen ke baad hum niche yeh likhenge => await connectDB() jisse hum iss connectDB function ko call kar rahe hai 
import userRouter from './routes/userRoutes.js'      //  yaha hum userRouter ko import kiye hai jaha pe hum different path ke liye routes create kiye hai and isko yaha niche routes wale section mai use kiye hai 
import chatRouter from './routes/chatRoutes.js'
import messageRouter from './routes/messageRoutes.js'
import creditRouter from './routes/creditRoutes.js'
import { stripeWebhooks } from './controllers/webhooks.js'

const app = express()

await connectDB()

//Stripe Webhooks
app.post('/api/stripe', express.raw({type: 'application/json'}), stripeWebhooks)

// Middleware
app.use(cors())
app.use(express.json())


//Routes
app.get('/', (req, res) => res.send('Server is Live'))
app.use('/api/user', userRouter)                    //   yaha hum jo routes banaye thae userRouter.js file mai unshare routes ko yaha use kr rahe hai 
app.use('/api/chat', chatRouter)
app.use('/api/message', messageRouter)
app.use('/api/credit', creditRouter)

const PORT = process.env.PORT || 3000      // agr port available hoga environment variable mai toh wo use hoga nhi toh port 3000 use hoga 


app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
} )



// iss file ko run krne ke liye terminal mai => cd server likhenge and then => npm run server 