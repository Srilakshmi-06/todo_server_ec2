//We will handle connectivity code between Express and MongoDB
//for commonjs modules we use require
// const mongoose = require('mongoose');

import mongoose from 'mongoose';  //for modules we use import
import dotenv from 'dotenv';
dotenv.config();

const connectDb = () => {
    try {
        mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected successfully");
    } catch (err) {
        console.error(err);
    }
}
export default connectDb;