import React from 'react'
import './Pagination.css'
import PaginationItem from './PaginationItem'

const Pagination = ({ currentPage, setCurrentPage, pagesCount }) => {

  let startPage = currentPage - 2
  let endPage = currentPage + 2
  const pages = []


  if (currentPage <= 4) {
    startPage = 1
    endPage = Math.min(7, pagesCount)
  } else if (currentPage >= pagesCount - 3) {
    startPage = Math.max(1, pagesCount - 6)
    endPage = pagesCount
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i)
  }

  return (
    <div className='pagination_row'>
      <button
        disabled={currentPage === 1}
        className='pagination_item'
        onClick={() => setCurrentPage(currentPage - 1)}>Prev
      </button>

      <span className={currentPage >= 8 ? 'ellipsis' : 'no-ellipsis'}>...</span>

      {pages.map((page) => {
        return <PaginationItem
          key={page}
          page={page}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage} />
      })}

      <span className={currentPage <= pagesCount - 7 ? 'ellipsis' : 'no-ellipsis'}>...</span>

      <button
        disabled={currentPage === pagesCount}
        className='pagination_item'
        onClick={() => setCurrentPage(currentPage + 1)}>Next
      </button>

    </div>



  )
}

export default Pagination