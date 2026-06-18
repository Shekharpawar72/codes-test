import { usePosts } from '../context/PostContext.jsx'

const Pagination = () => {
  const { currentPage, totalPages, setPage } = usePosts()

  if (totalPages <= 1) {
    return null
  }

  return (
    <nav className="flex flex-wrap items-center justify-center gap-2 mt-8">
      <button
        type="button"
        onClick={() => setPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-full px-4 py-2 text-sm font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed bg-slate-100 text-slate-700 hover:bg-slate-200"
      >
        Previous
      </button>
      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index + 1}
          type="button"
          onClick={() => setPage(index + 1)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            currentPage === index + 1
              ? 'bg-slate-900 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {index + 1}
        </button>
      ))}
      <button
        type="button"
        onClick={() => setPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-full px-4 py-2 text-sm font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed bg-slate-100 text-slate-700 hover:bg-slate-200"
      >
        Next
      </button>
    </nav>
  )
}

export default Pagination
