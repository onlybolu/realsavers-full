import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
    },
    avatar: {
        type: String,
        default: 'https://images.unsplash.com/photo-1728577740843-5f29c7586afe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXZhdGFyfGVufDB8fDB8fHww',
    },
    balance:{
        type: Number,
        default: 0,
    
    },
    transactions:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Transaction',
        },
        {
            name: String,
            amount: Number,
            date: Date,
            type: String,
            category: String,
        }
    ],
    groups: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Group',
        },
        {
            name: String,
            members: [String],
            createdAt: Date,
            transactions: [
                {
                    name: String,
                    amount: Number,
                    date: Date,
                    type: String,
                    category: String,
                }
            ],
            nextpayout: Date,
            amount: Number,
            rounds: Number,
            state:{ 
                type: String,
                enum: ['active', 'pending', 'completed'],
                default: 'active',
            },
            active: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'group',
                },
                {
                    name: String,
                    amount: Number,
                    date: Date,
                    type: String,
                    category: String,
                    nextpayout: Date,
                    rounds: Number,
                    state: String,
                    members: [String],
                    createdAt: Date,
                }
            ],
            pending: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'group',
                },
                {
                    name: String,
                    amount: Number,
                    date: Date,
                    type: String,
                    category: String,
                    nextpayout: Date,
                    rounds: Number,
                    state: String,
                    members: [String],
                    createdAt: Date,
                }
            ],
            completed: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'group',
                },
                {
                    name: String,
                    amount: Number,
                    date: Date,
                    type: String,
                    category: String,
                    nextpayout: Date,
                    rounds: Number,
                    state: String,
                    members: [String],
                    createdAt: Date,
                }
            ],

        }
    ],
    notifications:[
        {
            message: String,
            date: Date,
            read: {
                type: Boolean,
                default: false,
            },
        }
    ],
    totalsavings: {
        type: Number,
        default: 0,
    },
    totalexpenses: {
        type: Number,
        default: 0,
    },
    totalincome: {
        type: Number,
        default: 0,
    },
    totalbalance: {
        type: Number,
        default: 0,
    },
    groupsjoined:{
        type: Number,
        default: 0,
    },
    groupscreated:{
        type: Number,
        default: 0,
    },
    reliabilityscore:{
        type: Number,
        default: 0,
    },
    payoutreceived:{
        type: Number,
        default: 0,
    },
    payoutpending:{
        type: Number,
        default: 0,
    },
    payouttotal:{
        type: Number,
        default: 0,
    },
    paymentMethods:[],


}, { timestamps: true })

const User = mongoose.model('User', userSchema);

export default User;