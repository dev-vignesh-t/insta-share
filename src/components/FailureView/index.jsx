import './index.css'

const FailureView = ({onRetry}) => (
  <div className="failure-view-container">
    <img
      src="https://res.cloudinary.com/dyuv473hl/image/upload/v1777275005/Group_7737_s36wxq.png"
      alt="failure view"
      className="failure-view-img"
    />
    <p className="failure-view-heading">
      Something went wrong. Please try again
    </p>
    <button type="button" className="failure-retry-btn" onClick={onRetry}>
      Try again
    </button>
  </div>
)

export default FailureView
