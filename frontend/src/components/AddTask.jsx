import React, { use, useState } from 'react'
import { Card } from './ui/card'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import api from '@/lib/axios'

const AddTask = ({ handleNewTaskAdd }) => {
  const [newTask, setNewTask] = useState("");
  const AddTask = async () => {
    if (newTask.trim()) {
      try {
        await api.post("/tasks", { title: newTask });
        toast.success("Task added successfully!");
        handleNewTaskAdd();
      }
      catch (error) {
        console.error("Error adding task:", error);
        toast.error("Failed to add task. Please try again later.");
      }

      setNewTask("");
    }
    else {
      toast.error("Task title cannot be empty.");
    }
  }

  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Input 
              type="text"
              placeholder="Add a new task..."
              className="h-12 text-base bg-input sm:flex-1 border-border/50 focus:ring-2 focus:ring-ring/50 rounded-md px-3"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  AddTask();
                }
              }}
            />

            <Button 
              variant="gradient" 
              size="xl" className="px-6" 
              onClick={AddTask}
              disabled={!newTask.trim()}
            >
                <Plus className="size-5" />
                Add Task
            </Button>
        </div>
    </Card>
  )
}

export default AddTask