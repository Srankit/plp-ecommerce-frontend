import mongoose from "mongoose";

const  dbConnect = async()=>{
    try{
       await mongoose.connect(`${process.env.MONGO_URI}`)
        console.log("MongoDb  connected successfully....!")
    }catch(error){
        console.log("MongoDb not connected successfully....!")
        process.exit(1);

    }
}

export default dbConnect;