import AddTask from "@/components/AddTask"
import DateTimeFilter from "@/components/DateTimeFilter"
import Footer from "@/components/Footer"
import Header from "@/components/Header"
import StatAndFilter from "@/components/StatAndFilter"
import TaskList from "@/components/TaskList"
import TaskListPagination from "@/components/TaskListPagination"
import { useState, useEffect, useMemo } from "react"
import { toast } from "sonner"
import api from "@/lib/axios"
import {visibleTaskLimit} from "@/lib/data"

export const HomePage = () => {
    const [tasksBuffer, setTasksBuffer] = useState([]);
    const [activeTasksCount, setActiveTasksCount] = useState(0);
    const [completedTasksCount, setCompletedTasksCount] = useState(0);
    const [filter, setFilter] = useState("All");
    const [datequery, setDateQuery] = useState("Today");
    const [page, setPage] = useState(1);

    useEffect(() => {
        fetchTasks();
    }, [datequery]);

    useEffect(() => {
        setPage(1);
    }, [datequery, filter]);

    const fetchTasks = async () => {
        try {
            const res = await api.get(`/tasks?filter=${datequery}`);
            setActiveTasksCount(res.data.activeCount || 0);
            setCompletedTasksCount(res.data.completedCount || 0);
            setTasksBuffer(res.data.tasks || []);
            console.log("Fetched tasks:", res.data);
        }
        catch (error) {
            console.error("Error fetching tasks:", error);
            toast.error("Failed to fetch tasks. Please try again later.");
        }
    };

    const filterTasks = useMemo(() => {
        const list = Array.isArray(tasksBuffer) ? tasksBuffer : [];
        if (filter === "Active") return list.filter(t => t.status === "Active");
        if (filter === "Completed") return list.filter(t => t.status === "Completed");
        return list;
    }, [tasksBuffer, filter]);

    const visibleTasks = useMemo(() => {
        const start = (page - 1) * visibleTaskLimit;
        return filterTasks.slice(start, start + visibleTaskLimit);
    }, [filterTasks, page]);
    
    const totalPages = Math.ceil(filterTasks.length / visibleTaskLimit);

    const handleNextPage = () => {
        if (page < totalPages) {
            setPage(page + 1);
        }
    };

    const handlePrevPage = () => {
        if (page > 1) {
            setPage(page - 1);
        } 
    };

    const handleChangePage = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setPage(newPage);
        }   
    };

    useEffect(() => {
        if (page > 1 && visibleTasks.length === 0) setPage(p => Math.max(1, p - 1));
    }, [visibleTasks.length, page]);

	return (
        <div className="min-h-screen w-full bg-white relative">
            {/* Dual Gradient Overlay (Top) Background */}
            <div
                className="absolute inset-0 z-0"
                style={{
                backgroundImage: `
                    linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px),
                    radial-gradient(circle 500px at 0% 20%, rgba(139,92,246,0.3), transparent),
                    radial-gradient(circle 500px at 100% 0%, rgba(59,130,246,0.3), transparent)
                `,
                backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
                }}
            />
            {/* Your Content/Components */}
            
            <div className="container pt-8 mx-auto relative z-10">
                <div className="w-full max-w-2xl mx-auto space-y-6">
                    {/* Header */}
                    <Header />

                    {/* AddTask */}
                    <AddTask handleNewTaskAdd={fetchTasks} />

                    <StatAndFilter 
                        completedTaskCount={completedTasksCount}
                        activeTaskCount={activeTasksCount}
                        filter = {filter} 
                        setFilter={setFilter}
                    />

                    <TaskList filteredTasks={visibleTasks} filter={filter} handleDeleteTask={fetchTasks} />

                    <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                        <TaskListPagination 
                            page={page}
                            totalPages={totalPages}
                            handleNextPage={handleNextPage}
                            handlePrevPage={handlePrevPage}
                            handleChangePage={handleChangePage}
                        />
                        <DateTimeFilter 
                            datequery={datequery}
                            setDateQuery={setDateQuery}
                        />
                    </div>

                    <Footer activeTasksCount={activeTasksCount} completedTasksCount={completedTasksCount} />

                </div>
            </div>

        </div>


        
    )
}
