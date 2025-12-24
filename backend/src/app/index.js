import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {connectDb} from '../../lib/connectdb.js';
import authRoutes from './routes/auth.routes.js';
import cookiesParser from 'cookie-parser';
dotenv.config();

const app = express();

const allowedOrigins = [
    process.env.FRONTEND_URL,
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:5173',
    'http://localhost:8000'  

];
connectDb()

app.use(cookiesParser());

app.use(cors(
    {
        origin: allowedOrigins,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    }
));
app.use(express.json());


const PORT = process.env.PORT || 8000;

app.use('/api/auth', authRoutes);
app.use('/api/group', authRoutes);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

