import bcrypt from 'bcrypt';
import { generateToken, verifyToken } from "../../../lib/jwt.js";
import User from '../models/user.model.js';

export const RegisterUser = async (req, res) => {
    try{
        const { name, email, password} = req.body
        
        if(!name || !email || !password){
            return res.status(400).json({ message: "All fields are required" });
        }
        const existingUser = await User.find({ selector: { email } });
        if(existingUser){
            return res.status(409).json({ message: "User already exists" });
        }
        if(password.length < 6){
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }
        const hassedPassword = await bcrypt.hash(password, 10);
        const user =  User
        const newUser = await user.create({
            name,
            email,
            password: hassedPassword,
            balance: 0,
            transactions: [],
            groups: [],
            notifications: [],
            totalsavings: 0,
            totalexpenses: 0,
            totalincome: 0,
            totalbalance: 0,
            groupsjoined: 0,
            groupscreated: 0,
            reliabilityscore: 0,
            payoutreceived: 0,
            payoutpending: 0,
            payouttotal: 0,
        });
       generateToken(res, newUser.id);
        return res.status(201).json({ message: "User registered successfully", data:{
            userId: newUser.id,
            name: newUser.name,
        }});
         
    }
    catch(err){
        console.log(err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const LoginUser = async (req, res) => {
    try{
        const { email, password} = req.body
        
        if(!email || !password){
            return res.status(400).json({ message: "All fields are required" });
        }
        const user = await User.findOne({ email });
        if(!user){
            return res.status(404).json({ message: "User not found" });
        }
        // const isPasswordValid = await bcrypt.compare(password, user.password);
        // if(!isPasswordValid){
        //     return res.status(401).json({ message: "Invalid credentials" });
        // }
        const token = generateToken(res, user.id);
        return res.status(200).json({ message: "User logged in successfully", data:{
            userId: user.id,
            name: user.name,
            token
        }});
    }
    catch(err){ 
        console.log(err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const LogoutUser = async (req, res) => {
    try{
        res.clearCookie('token');
        return res.status(200).json({ message: "User logged out successfully" });
    }
    catch(err){
        console.log(err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const GetUser = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    const userId = await verifyToken(token);
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

   


    return res.status(200).json({
      message: "User fetched successfully",
      data: {
        userId: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        reliabilityscore: user.reliabilityscore,
        payoutreceived: user.payoutreceived,
        payoutpending: user.payoutpending,
        payouttotal: user.payouttotal,
        groupsjoined: user.groupsjoined,
        groupscreated: user.groupscreated,
        balance: user.balance,
        transactions: user.transactions,
        groups: user.groups,
        notifications: user.notifications,
        totalsavings: user.totalsavings,
        totalexpenses: user.totalexpenses,
        totalincome: user.totalincome,
        totalbalance: user.totalbalance,
      },
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
