import mongoose from 'mongoose';

export const connection=async()=>{
    try {
        await mongoose.connect(process.env.DB_STRING,{
            dbName:"paytm",
        })
        console.log('Database Connected');
    } catch (error) {
        console.error("error connecting to Mongoose",error);
        
    }

}


export default connection;