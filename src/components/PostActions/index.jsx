import { HeartOutlineIcon, HeartFilledIcon, CommentIcon, ShareIcon } from '../Icons'
import './index.css'

const PostActions = ({ postId, isLiked, onToggleLike }) => (
  <div className="post-actions-row">
    {isLiked ? (
      <button
        type="button"
        data-testid="unLikeIcon"
        className="post-action-btn"
        onClick={() => onToggleLike(postId, false)}
      >
        <HeartFilledIcon size={22} />
      </button>
    ) : (
      <button
        type="button"
        data-testid="likeIcon"
        className="post-action-btn"
        onClick={() => onToggleLike(postId, true)}
      >
        <HeartOutlineIcon size={22} color="#4a5568" />
      </button>
    )}
    <button type="button" className="post-action-btn">
      <CommentIcon size={22} color="#4a5568" />
    </button>
    <button type="button" className="post-action-btn">
      <ShareIcon size={22} color="#4a5568" />
    </button>
  </div>
)

export default PostActions