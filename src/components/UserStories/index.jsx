import {useState, useEffect} from 'react'
import Slider from 'react-slick'
import Cookies from 'js-cookie'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import UserStory from '../UserStory'
import UserStoriesModal from '../UserStoriesModal'
import FailureView from '../FailureView'
import apiStatusConstants from '../../constants/APIConstants'
import {reactSlickSettings} from '../../constants/UIConstants'
import './index.css'

const UserStories = () => {
  const [stories, setStories] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [activeStory, setActiveStory] = useState(null)

  const fetchStories = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const token = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/insta-share/stories'
    const options = {
      headers: {Authorization: `Bearer ${token}`},
    }
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        setStories(data.users_stories)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    fetchStories()
  }, [])

  if (apiStatus === apiStatusConstants.inProgress) {
    return (
      <div className="stories-loader-container" data-testid="loader">
        <div className="custom-loader" />
      </div>
    )
  }

  if (apiStatus === apiStatusConstants.failure) {
    return <FailureView onRetry={fetchStories} />
  }

  return (
    <>
      <ul className="user-stories-container">
        <Slider {...reactSlickSettings}>
          {stories.map(story => (
            <UserStory
              key={story.user_id}
              story={story}
              onClick={setActiveStory}
            />
          ))}
        </Slider>
      </ul>
      <UserStoriesModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
      />
    </>
  )
}

export default UserStories
