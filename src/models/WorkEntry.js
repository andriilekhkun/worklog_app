import mongoose from 'mongoose';

export default mongoose.model("WorkEntry",
    mongoose.Schema({
        username: String,
        displayName: String,
        description: String,
        startTime: String,
        endTime: String,
        status: String
    })
);