import dotenv from 'dotenv';
import express from 'express';
import taskRouter from './routes/tasksRouter.js';
import { connectDB } from './config/db.js';
import cors from 'cors';

dotenv.config();
const port = process.env.PORT || 5001;
const app = express();

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use("/api/tasks", taskRouter);

connectDB().then(() => {
    app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    });
});










