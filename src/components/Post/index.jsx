import {useState} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import PostActions from '../PostActions'
import CommentSection from '../CommentSection'
import './index.css'

const Post = ({post}) => {
  const {
    post_id: postId,
    user_id: userId,
    user_name: userName,
    profile_pic: profilePic,
    post_details: postDetails,
    likes_count: initialLikes,
    comments,
    created_at: createdAt,
  } = post

  const [isLiked, setIsLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(initialLikes)

  const onToggleLike = async (id, likeStatus) => {
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/insta-share/posts/${id}/like`
    const options = {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({like_status: likeStatus}),
    }
    const response = await fetch(url, options)
    if (response.ok) {
      setIsLiked(likeStatus)
      setLikesCount(prev => (likeStatus ? prev + 1 : prev - 1))
    }
  }

  return (
    <li className="post-card">
      <div className="post-header">
        <img
          src={profilePic}
          alt="post author profile"
          className="post-author-img"
        />
        <Link to={`/users/${userId}`} className="post-author-name">
          {userName}
        </Link>
      </div>

      <img src={postDetails.image_url} alt="post" className="post-image" />

      <div className="post-body">
        <PostActions
          postId={postId}
          isLiked={isLiked}
          onToggleLike={onToggleLike}
        />
        <p className="post-likes-count">{likesCount} likes</p>
        <p className="post-caption">{postDetails.caption}</p>
        <CommentSection comments={comments} />
        <p className="post-time">{createdAt}</p>
      </div>
    </li>
  )
}

export default Post
