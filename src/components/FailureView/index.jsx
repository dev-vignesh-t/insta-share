import './index.css'

const FailureView = ({onRetry}) => (
  <div className="failure-view-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/instagram-mini-project/failure/instagram-mini-project-failure-img.png"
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
