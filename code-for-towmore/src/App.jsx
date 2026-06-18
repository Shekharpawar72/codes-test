import { PostProvider, usePosts } from './context/PostContext.jsx'
import PostCard from './components/PostCard.jsx'
import Pagination from './components/Pagination.jsx'

const PostsView = () => {
  const { currentPosts, loading, error, posts } = usePosts()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-amber-100 px-4">
        <div className="rounded-3xl border border-slate-200 bg-white px-10 py-8 shadow-lg text-center ">
          <p className="text-xl font-semibold text-slate-900">Loading...</p>
          <p className="mt-2 text-sm text-slate-500">Preparing posts for you — please wait 5 seconds.</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <div className="rounded-3xl border border-red-200 bg-white px-10 py-8 shadow-xl text-center">
          <p className="text-xl font-semibold text-red-600">Error</p>
          <p className="mt-2 text-sm text-slate-600">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-amber-100 px-4 py-8 sm:px-6">
      <section className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-3 rounded-3xl bg-white p-8 shadow-lg sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-red-600">Post list</p>
            <h1 className="mt-3 text-3xl font-bold text-slate-900">Latest posts from API</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Showing 6 cards at once. Remove a card to shift a new post into the current page.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-600 shadow-sm">
            Total posts: <span className="font-semibold text-slate-900">{posts.length}</span>
          </div>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {currentPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        <Pagination />
      </section>
    </main>
  )
}

const App = () => {
  return (
    <PostProvider>
      <PostsView />
    </PostProvider>
  )
}

export default App;
