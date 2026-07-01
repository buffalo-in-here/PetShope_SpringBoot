import './Paging.css'

type PagingProps = {
  currentPage: number
  totalPages: number
  onPageChange?: (page: number) => void
}

function Paging({ currentPage, totalPages, onPageChange }: PagingProps) {
  if (totalPages <= 1) return null

  const getPageNumbers = () => {
    const pages: (number | string)[] = []
    const range = 1 // Number of sibling page buttons to show around the current page

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - range && i <= currentPage + range)
      ) {
        pages.push(i)
      } else if (
        (i === currentPage - range - 1 && i > 1) ||
        (i === currentPage + range + 1 && i < totalPages)
      ) {
        pages.push('...')
      }
    }

    return pages.filter((item, index) => pages.indexOf(item) === index)
  }

  const pageNumbers = getPageNumbers()

  return (
    <nav className="app-paging" aria-label="Pagination">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange?.(1)}
        title="Trang đầu"
        className="paging-nav-btn"
      >
        &laquo;
      </button>
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange?.(currentPage - 1)}
        title="Trang trước"
        className="paging-nav-btn"
      >
        &lsaquo;
      </button>

      {pageNumbers.map((page, index) => {
        if (page === '...') {
          return (
            <span key={`ellipsis-${index}`} className="paging-ellipsis">
              ...
            </span>
          )
        }

        return (
          <button
            key={page}
            type="button"
            className={page === currentPage ? 'is-active' : ''}
            onClick={() => onPageChange?.(Number(page))}
          >
            {page}
          </button>
        )
      })}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange?.(currentPage + 1)}
        title="Trang sau"
        className="paging-nav-btn"
      >
        &rsaquo;
      </button>
      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange?.(totalPages)}
        title="Trang cuối"
        className="paging-nav-btn"
      >
        &raquo;
      </button>
    </nav>
  )
}

export default Paging
