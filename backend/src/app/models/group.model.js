import mongoose from "mongoose";

const groupSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    description:{
        type: String,
        required: true,
    },
    contributions:{
        type: Number,
        default: 0,
    },
    createdBy:{
        type: String,
        required: true,
    },
    members:{
        type: [String],
        required: true,
    },
    rounds:{
        type: Number,
        required: true,
    },
    totalSavings:{
        type: Number,
        default: 0,
    },
    transactions:[
        {
            name: String,
            amount: Number,
            date: Date,
            type: String,
            category: String,
            rounds: Number,
        }
    ],
    numberOfMembers:{
        type: Number,
        required: true,
    },
    startDate:{
        type: Date,
        required: true,
    },
    endDate:{
        type: Date,
        required: true,
    }
}, { timestamps: true })

const Group = mongoose.model('Group', groupSchema);

export default Group;