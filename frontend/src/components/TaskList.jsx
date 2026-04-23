import React from 'react'
import TaskCard from './TaskCard'
import TaskEmptyState from './TaskEmptyState';

const TaskList = ({ filteredTasks, filter, handleDeleteTask }) => {

  if (filteredTasks.length === 0 ) {
    return (
        <TaskEmptyState filter={filter} />
    )
  }

  return (
    <div className="space-y-4">
      {filteredTasks.map((task, index) => (
        <TaskCard 
          key={task._id} 
          task={task} 
          index={index} 
          className="bg-gradient-card shadow-custom-lg"
          handleDeleteTask={handleDeleteTask}
        />
      ))}
    </div>
  )
}

export default TaskList