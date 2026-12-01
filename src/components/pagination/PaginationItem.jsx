import React from 'react'
import './PaginationItem.css'
const PaginationItem = ({ currentPage, setCurrentPage, page }) => {
    return (
        <button
            className={currentPage === page ?
                'pagination_item pagination_selected' :
                'pagination_item'}
            onClick={() => setCurrentPage(page)}>
            {page}
        </button>
    )
}

export default PaginationItem