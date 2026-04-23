import React from 'react'

const Footer = ({completedTasksCount = 0, activeTasksCount = 1}) => {
  return (
    <div>
      {completedTasksCount + activeTasksCount > 0 && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {completedTasksCount > 0 && (
              <> 
                You have {completedTasksCount} completed 
                {activeTasksCount > 0 && (
                <> and {activeTasksCount} active </>
              )}
              </>
            )}

            {completedTasksCount === 0 && activeTasksCount > 0 && (
              <>
                Start working on your tasks! You have {activeTasksCount} active tasks.
              </>
            )}
          </p>
        </div>
      )}
    </div>
  )
}

export default Footer