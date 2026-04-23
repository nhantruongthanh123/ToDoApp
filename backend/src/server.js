import dotenv from 'dotenv';
import express from 'express';
import taskRouter from './routes/tasksRouter.js';
import { connectDB } from './config/db.js';
import cors from 'cors';
import path from 'path';

dotenv.config();
const port = process.env.PORT || 5001;
const __dirname = path.resolve();
const app = express();

app.use(express.json());

if (process.env.NODE_ENV !== 'production') {
    app.use(cors({
        origin: 'http://localhost:5173'
    }));
}

app.use("/api/tasks", taskRouter);

if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get('/*catchAll', (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
    });
}

connectDB().then(() => {
    app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    });
});










