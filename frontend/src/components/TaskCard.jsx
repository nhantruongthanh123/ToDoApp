import React from 'react'
import { useState } from 'react'
import { Card } from './ui/card'
import { Button } from './ui/button'
import { cn } from '@/lib/utils';
import { Calendar, CheckCircle2, Circle, SquarePen, Trash2 } from 'lucide-react';
import { Input } from './ui/input';
import api from '@/lib/axios';
import { toast } from 'sonner';


const TaskCard = ({task, index, handleDeleteTask}) => {
  const [isEditting, setIsEditting] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title || "");

  const deleteTask = async () => {
    try{
      await api.delete(`/tasks/${task._id}`);
      toast.success("Task deleted successfully");
      handleDeleteTask();
    } catch (error) {
      console.error("Error deleting task:", error);
      toast.error("Failed to delete task. Please try again later.");
    }
  }

  const toggleTaskStatus = async () => {
    try {
      const newStatus = task.status === "Active" ? "Completed" : "Active";
      await api.put(`/tasks/${task._id}`, { status: newStatus, completedAt: newStatus === "Completed" ? new Date().toISOString() : null });
      toast.success("Task status updated successfully");
      handleDeleteTask();
    } catch (error) {
      console.error("Error updating task status:", error);
      toast.error("Failed to update task status. Please try again later.");
    }
  }

  const editTask = () => {
    setIsEditting(true);
  };

  const updateTask = async () => {
    try {
      await api.put(`/tasks/${task._id}`, { title: editedTitle });
      toast.success("Task updated successfully");
      setIsEditting(false);
      handleDeleteTask();
    }
    catch (error) {
      console.error("Error updating task:", error);
      toast.error("Failed to update task. Please try again later.");
    }
  }

  return (
    <Card className={cn("p-4 bg-gradient-card border-0 shadow-custom-md hover:shadow-custom-lg transition-all duration-200 animate-fade-in group",
      task.status === "completed" && "opacity-75")
    }
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "flex-shrink-0 size-8 rounded-full transition-all duration-200",
            task.status === "Completed"
              ? "text-success hover:text-success/80"
              : "text-muted-foreground hover:text-primary"
          )}
          onClick={toggleTaskStatus}
        >
          {task.status === "Completed" ? (
            <CheckCircle2 className="size-5" />
          ) : (
            <Circle className="size-5" />
          )}
        </Button>

        {/* Task Title */}
        <div className="flex-1 min-w-0">
          {isEditting ? (
            <Input
              placeholder="Edit task title"
              className="flex-1 h-12 text-base border-border-50 focus:border-primary/50 focus:ring-primary/20"
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  updateTask();
                }
              }}
              onBlur={updateTask}
            />
          ) : (
            <p 
              className={cn(
                "text-base transition-all duration-200",
                task.status === "Completed" 
                  ? "line-through text-muted-foreground" 
                  : "text-foreground" 
              )}
            >
              {task.title} 
            </p>
          )}

          {/* Created date and completed date */}
          <div className="flex items-center gap-2 mt-1">
            <Calendar className="size-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {new Date(task.createdAt).toLocaleString()}
            </span>

            {task.status === "Completed" && (
              <>
                <Calendar className="size-3 text-success" />
                <span className="text-xs text-success">
                  {new Date(task.completedAt).toLocaleString()}
                </span>
              </>
            )}
          </div>
        </div>


        {/* Edit Button and Delete Button */}
        <div className="hidden gap-2 group-hover:inline-flex animate-slide-up">
          {/* Edit Button */}
          <Button 
            variant="ghost" 
            size="icon"
            className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-info"
            onClick={editTask}
          >
            <SquarePen className="size-4" />
          </Button>

          {/* Delete Button */}
          <Button 
            variant="ghost" 
            size="icon"
            className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-destructive"
            onClick={deleteTask}
          >
            <Trash2 className="size-4" />
          </Button>

        </div>

      </div>
    </Card>
  )
}

export default TaskCard