import React from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { cn } from "@/lib/utils"

const TaskListPagination = ({ page, totalPages, handleNextPage, handlePrevPage, handleChangePage }) => {
  const generatepage = () => {
    const pages = []
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (page < 3 ) {
        pages.push(1, 2, 3, "...", totalPages)
      }
      else if (page > totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages)
      }
      else {
        if (page + 2 === totalPages) {
          pages.push(1, "...", page - 1, page, page + 1, totalPages)
        }
        else if (page - 2 === 1) {
          pages.push(1, page - 1, page, page + 1, "...", totalPages)
        }
        else pages.push(1, "...", page - 1, page, page + 1, "...", totalPages)
      }
    }
    return pages;
  }

  return (
    <div className="flex justify-center mt-4">
      <Pagination>
        <PaginationContent>
          {/* Previous Button */}
          <PaginationItem>
            <PaginationPrevious 
              onClick={page === 1 ? undefined : handlePrevPage}
              className={cn(
                "cursor-pointer",
                page === 1 ? "pointer-events-none opacity-50" : "hover:bg-gray-200"
              )}
            />
          </PaginationItem>

          {/* Page Links */}
          {generatepage().map((p, index) => (
            <PaginationItem key={index}>
              {p === "..." ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink 
                  isActive={p === page}
                  onClick={(e) => {
                    e.preventDefault();
                    handleChangePage(p);
                  }}
                >
                  {p}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}

          {/* Next Button */}
          <PaginationItem>
            <PaginationNext
              onClick={page === totalPages ? undefined : handleNextPage}
              className={cn(
                "cursor-pointer",
                page === totalPages ? "pointer-events-none opacity-50" : "hover:bg-gray-200"
              )}
            />
          </PaginationItem>

          
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export default TaskListPagination