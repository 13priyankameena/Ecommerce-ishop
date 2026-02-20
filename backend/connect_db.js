import mongoose from 'mongoose';

const ConnectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME,
        });
        console.log("MONGO DB Connected");
    } catch (error) {
        console.error("MONGO DB connection failed", error.message);
    }
}

export default ConnectDB;