import Task from '../models/Task.js';

export const getAllTasks = async (req, res) => {
    const {filter = "All"} = req.query;
    const now = new Date();
    let StartDay;

    switch (filter) {
        case "Today":
            StartDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            break;
        case "This Week":
            const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay; 
            const firstDayOfWeek = now.getDate() + distanceToMonday;
            StartDay = new Date(now.getFullYear(), now.getMonth(), firstDayOfWeek);
            StartDay.setHours(0, 0, 0, 0);
            break;
        case "This Month":
            StartDay = new Date(now.getFullYear(), now.getMonth(), 1);
            break;
        default:
            StartDay = null;
    }

    const query = StartDay ? { createdAt: { $gte: StartDay } } : {};


    try {
        const result = await Task.aggregate([
            {
                $match: query
            },
            {
                $facet: {
                    tasks: [ { $sort: { createdAt: -1 } } ],
                    activeCount: [ { $match: { status: 'Active' } }, { $count: 'count' } ],
                    completedCount: [ { $match: { status: 'Completed' } }, { $count: 'count' } ]
                }
            }
        ])
        const tasks = result[0].tasks;
        const activeCount = result[0].activeCount[0]?.count || 0;
        const completedCount = result[0].completedCount[0]?.count || 0;

        res.status(200).json({ tasks, activeCount, completedCount });
    } catch (error) {
        console.error("Error fetching tasks:", error);
        res.status(500).json({ message: error.message });
    }
};

export const createTask = async (req, res) => {
    try {
        const { title } = req.body;
        const task = new Task({ title });
        await task.save();
        res.status(201).json(task);
    } catch (error) {
        console.error("Error creating task:", error);
        res.status(400).json({ message: error.message });
    }
};

export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json(task);
    } catch (error) {
        console.error("Error updating task:", error);
        res.status(400).json({ message: error.message });
    }
};

export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        await Task.findByIdAndDelete(id);
        res.status(200).json({ message: `Da xoa viec can lam co id ${id}` });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
