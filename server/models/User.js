import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';               // yaha hum bcrypt.js package ko import kiye hai jisko hum password ko hash mai convert krne ke liye use karenge

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    credits: {type: Number, default: 20},
})        //  yeh user schema define kiye hai hum yaha 


// Password ko hash form mai convert karenge database mai save krne se pehle toh uske liye yeh likhenge
userSchema.pre('save', async function (next) {
    if(!this.isModified('password')){
        return next()
    }
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
    next();
})             // yeh pura likhenge password ko hash mai convert krne ke liye



const User = mongoose.model('User', userSchema);           // yaha hum user model ya collection bolo wo banaye hai user schema ke liye

export default User;         // yaha hum User model ko export krne ke liye likhe hai and humne user model bana liya hai taki hum user ka data ko store kr paye mongodb database mai  


