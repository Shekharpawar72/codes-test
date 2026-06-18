import { usePosts } from '../context/PostContext.jsx'

const PostCard = ({ post }) => {
  const { removePost } = usePosts()
  const imageUrl = `https://picsum.photos/seed/post-${post.id}/400/220`

  return (
    <article className="rounded-3xl bg-white shadow-xl ring-1 ring-slate-900/5 overflow-hidden min-w-[280px]">
      <div className="h-44 overflow-hidden">
        <img src={imageUrl} alt={post.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-red-600 font-semibold">Post</p>
            <h2 className="mt-2 text-lg font-semibold text-slate-900">{post.title}</h2>
          </div>
          <button
            onClick={() => removePost(post.id)}
            className="rounded-full bg-red-600 text-white w-9 h-9 grid place-items-center hover:bg-red-700 transition"
            aria-label="Remove post"
          >
            ×
          </button>
        </div>
        <p className="text-sm leading-6 text-slate-600">{post.body}</p>
      </div>
    </article>
  )
}

export default PostCard
