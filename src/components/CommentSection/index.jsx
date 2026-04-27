import './index.css'

const CommentSection = ({comments}) => (
  <div className="comment-section">
    {comments.map(comment => (
      <p key={comment.user_id} className="comment-item">
        <span className="comment-username">{comment.user_name}</span>
        {comment.comment}
      </p>
    ))}
  </div>
)

export default CommentSection
