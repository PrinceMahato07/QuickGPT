import express from 'express'
import dns from 'node:dns'
import 'dotenv/config'         // isko import kiye hai taki hum environment variable ko use kr sake
import cors from 'cors'
import connectDB from './configs/db.js'          //  yaha hum import kiye hai connectDB function ko jo ki => db.js file mai likhe hai and isko likhen ke baad hum niche yeh likhenge => await connectDB() jisse hum iss connectDB function ko call kar rahe hai 
import userRouter from './routes/userRoutes.js'      //  yaha hum userRouter function ko import kiye hai jaha pe hum different path ke liye routes create kiye hai and isko yaha niche routes wale section mai use kiye hai 
import chatRouter from './routes/chatRoutes.js'       //  yaha hum chatRouter function ko import kiye hai jaha pe hum different path ke liye routes create kiye hai and isko yaha niche routes wale section mai use kiye hai 
import messageRouter from './routes/messageRoutes.js'  //  yaha hum messageRouter function ko import kiye hai jaha pe hum different path ke liye routes create kiye hai and isko yaha niche routes wale section mai use kiye hai 
import creditRouter from './routes/creditRoutes.js'       //  yaha hum creditRouter function ko import kiye hai jaha pe hum different path ke liye routes create kiye hai and isko yaha niche routes wale section mai use kiye hai 
import { stripeWebhooks } from './controllers/webhooks.js'    //  yaha hum import kiye hai stripeWebhooks controller function ko jo hum webhooks.js file mai banaye thae

dns.setServers(['8.8.8.8', '1.1.1.1'])

const app = express()

await connectDB()

//Stripe Webhooks
app.post('/api/stripe', express.raw({type: 'application/json'}), stripeWebhooks)                // yaha hum yeh route banaye hai stripe web hooks ke liye 

// Middleware
app.use(cors())
app.use(express.json())


//Routes
app.get('/', (req, res) => res.send('Server is Live'))
app.use('/api/user', userRouter)                    //   yaha hum jo routes banaye thae userRoutes.js file mai unshare routes ko yaha use kr rahe hai 
app.use('/api/chat', chatRouter)                    //   yaha hum jo routes banaye thae chatRoutes.js file mai unshare routes ko yaha use kr rahe hai 
app.use('/api/message', messageRouter)               //   yaha hum jo routes banaye thae messageRoutes.js file mai unshare routes ko yaha use kr rahe hai 
app.use('/api/credit', creditRouter)                   //   yaha hum jo routes banaye thae creditRoutes.js file mai unshare routes ko yaha use kr rahe hai 

const PORT = process.env.PORT || 3000      // agr port available hoga environment variable mai toh wo use hoga nhi toh port 3000 use hoga 


app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
} )



// iss file ko run krne ke liye terminal mai => cd server likhenge and then => npm run server 