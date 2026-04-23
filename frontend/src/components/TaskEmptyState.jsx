import React from 'react'
import { Card } from './ui/card'
import { Circle } from 'lucide-react'

const TaskEmptyState = ( { filter } ) => {
  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
        <div className="flex flex-col items-center gap-4 text-center">
            <Circle className="size-10 text-muted-foreground" />
            <div className="space-y-2">
                <h3>
                    {
                        filter === "active" ? "No active tasks yet!" :
                        filter === "completed" ? "No completed tasks yet!" :
                        "No tasks yet! Add a task to get started."
                    }
                </h3>
                <p className="text-sm text-muted-foreground">
                    {
                        filter === "active" ? "All tasks are completed. Great job!" :
                        filter === "completed" ? "You haven't completed any tasks yet. Let's get to work!" :
                        "Your task list is empty. Start by adding a new task above."
                    }
                </p>
            </div>
        </div>
    </Card>
  )
}

export default TaskEmptyState