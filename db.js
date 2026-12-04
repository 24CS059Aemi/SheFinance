const mongoose = require('mongoose');

const connectDB = async() => {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error('MONGODB_URI is not configured. Set it in the deployment environment.');
    }

    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log(`✅ MongoDB Atlas Connected: ${conn.connection.host}`);
};

module.exports = connectDB;