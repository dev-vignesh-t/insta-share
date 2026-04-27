import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import Header from '../Header'
import Profile from '../Profile'
import FailureView from '../FailureView'
import apiStatusConstants from '../../constants/APIConstants'
import './index.css'

const MyProfile = () => {
  const [profileData, setProfileData] = useState(null)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const fetchProfile = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const token = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/insta-share/my-profile'
    const options = {
      headers: {Authorization: `Bearer ${token}`},
    }
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        setProfileData(data.profile)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return (
          <div className="profile-loader-container" data-testid="loader">
            <div className="custom-loader" />
          </div>
        )
      case apiStatusConstants.failure:
        return <FailureView onRetry={fetchProfile} />
      case apiStatusConstants.success:
        return <Profile profileData={profileData} isMyProfile />
      default:
        return null
    }
  }

  return (
    <div className="my-profile-page">
      <Header />
      <div className="my-profile-content">{renderContent()}</div>
    </div>
  )
}

export default MyProfile
