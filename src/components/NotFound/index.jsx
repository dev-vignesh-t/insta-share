import {useNavigate} from 'react-router-dom'
import './index.css'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="not-found-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/instagram-mini-project/not-found/instagram-mini-project-not-found-img.png"
        alt="page not found"
        className="not-found-img"
      />
      <h1 className="not-found-heading">Page Not Found</h1>
      <p className="not-found-desc">
        we are sorry, the page you requested could not be found.
        <br />
        Please go back to the homepage.
      </p>
      <button
        type="button"
        className="not-found-home-btn"
        onClick={() => navigate('/')}
      >
        Home Page
      </button>
    </div>
  )
}

export default NotFound
