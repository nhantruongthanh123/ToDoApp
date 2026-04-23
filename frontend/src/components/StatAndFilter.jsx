import { Filter } from 'lucide-react'
import React from 'react'
import { Badge } from './ui/badge'
import { FilterType } from '@/lib/data'
import { Button } from './ui/button'

const StatAndFilter = ({completedTaskCount = 0, activeTaskCount = 0, filter = "All", setFilter}) => {
  return (
    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        {/* Stats */}
        <div className="flex gap-3">
          <Badge variant="secondary" className="bg-white/50 text-accent-foreground border-info/20">
            {activeTaskCount} {FilterType.Active}
          </Badge>

          <Badge variant="secondary" className="bg-white/50 text-success border-success/20">
            {completedTaskCount} {FilterType.Completed}
          </Badge>
        </div>

        {/* Filter */}
        <div className="flex flex-col gap-2 sm:flex-row">
          {Object.keys(FilterType).map((type) => (
            <Button
              key={type}
              variant={filter === type ? "gradient" : "ghost"}
              size="sm"
              className="capitalize rounded-md"
              onClick={() => setFilter(type)}
            >
              <Filter className="size-4" />
              {FilterType[type]}
            </Button>
          ))}
        </div>
    </div>
  )
}

export default StatAndFilter