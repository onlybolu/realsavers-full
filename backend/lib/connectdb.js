import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

export  const connectDb = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URL)
        if(mongoose.connection.readyState === 1){
            console.log("Connected to database successfully");
        }
        else{
            console.log("Database connection failed");
        }
    }
    catch(err){
        console.log("Error connecting to database", err);
    }
}