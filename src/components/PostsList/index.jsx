import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import Post from '../Post'
import FailureView from '../FailureView'
import apiStatusConstants from '../../constants/APIConstants'
import './index.css'

const PostsList = ({searchQuery}) => {
  const [posts, setPosts] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [activeSearch, setActiveSearch] = useState(searchQuery || '')

  const fetchPosts = async (query = '') => {
    setApiStatus(apiStatusConstants.inProgress)
    const token = Cookies.get('jwt_token')
    const url = query
      ? `https://apis.ccbp.in/insta-share/posts?search=${query}`
      : 'https://apis.ccbp.in/insta-share/posts'
    const options = {
      headers: {Authorization: `Bearer ${token}`},
    }
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        setPosts(data.posts)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    if (searchQuery !== undefined) {
      setActiveSearch(searchQuery)
      fetchPosts(searchQuery)
    } else {
      fetchPosts()
    }
  }, [searchQuery])

  if (apiStatus === apiStatusConstants.inProgress) {
    return (
      <div className="posts-loader-container" data-testid="loader">
        <div className="custom-loader" />
      </div>
    )
  }

  if (apiStatus === apiStatusConstants.failure) {
    return <FailureView onRetry={() => fetchPosts(activeSearch)} />
  }

  if (
    activeSearch &&
    posts.length === 0 &&
    apiStatus === apiStatusConstants.success
  ) {
    return (
      <div className="search-not-found-container">
        <img
          src="https://res.cloudinary.com/dyuv473hl/image/upload/v1777273997/Group_skuvxc.png"
          alt="search not found"
          className="search-not-found-img"
        />
        <h1 className="search-not-found-heading">Search Not Found</h1>
        <p className="search-not-found-desc">
          Try different keyword or search again
        </p>
      </div>
    )
  }

  return (
    <>
      {activeSearch && posts.length > 0 && (
        <h1 className="search-results-heading">Search Results</h1>
      )}
      <ul className="posts-list-container">
        {posts.map(post => (
          <Post key={post.post_id} post={post} />
        ))}
      </ul>
    </>
  )
}

export default PostsList
