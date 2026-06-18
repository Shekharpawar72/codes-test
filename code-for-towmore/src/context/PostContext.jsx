import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const PostContext = createContext(null)

export const usePosts = () => {
  const context = useContext(PostContext)
  if (!context) {
    throw new Error('usePosts must be used within PostProvider')
  }
  return context
}

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 6

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(posts.length / pageSize))
  }, [posts.length])

  const currentPosts = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return posts.slice(start, start + pageSize)
  }, [currentPage, pageSize, posts])

  const loadPosts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts')
      if (!response.ok) {
        throw new Error('Failed to load posts')
      }
      const data = await response.json()
      setPosts(data)
    } catch (err) {
      setError(err.message || 'Something went wrong')
    }
  }, [])

  useEffect(() => {
    let timer = null
    let mounted = true

    loadPosts().finally(() => { 
      timer = setTimeout(() => {
        if (mounted) {
          setLoading(false)
        }
      }, 5000)
    })

    return () => {
      mounted = false
      if (timer) {
        clearTimeout(timer)
      }
    }
  }, [loadPosts])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const removePost = useCallback(              //Har baar new function.  toh mane  use kiya ha ki har ek baar new function create na ho.
                                              //  useCallback ka use kiya ha. jb bhi render toh same function use kar le 
    (postId) => {
      setPosts((current) => {   
        const updated = current.filter((post) => post.id !== postId)
        return updated
      })
    },
    [setPosts],
  )

  const setPage = useCallback(
    (page) => {
      setCurrentPage(Math.min(Math.max(1, page), totalPages))
    },
    [totalPages],
  )

  return (
    <PostContext.Provider
      value={{
        posts,
        currentPosts,
        loading,
        error,
        currentPage,
        totalPages,
        pageSize,
        setPage,
        removePost,
      }}
    >
      {children}
    </PostContext.Provider>
  )
}
