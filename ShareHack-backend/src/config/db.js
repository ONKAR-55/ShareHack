import mongoose from 'mongoose';
import dns from 'dns';
import env from './env.js';

const connectDB = async () => {
  try {
    // Configure public DNS resolvers to prevent querySrv ECONNREFUSED on Windows
    dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
    const conn = await mongoose.connect(env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Error: ${error.message}`);
  }
};

export default connectDB;
