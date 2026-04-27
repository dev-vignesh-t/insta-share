import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import Header from '../Header'
import Profile from '../Profile'
import FailureView from '../FailureView'
import apiStatusConstants from '../../constants/APIConstants'
import './index.css'

const UserDetails = () => {
  const {id} = useParams()
  const [profileData, setProfileData] = useState(null)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const fetchUserProfile = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/insta-share/users/${id}`
    const options = {
      headers: {Authorization: `Bearer ${token}`},
    }
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        setProfileData(data.user_details)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    fetchUserProfile()
  }, [id])

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return (
          <div className="profile-loader-container" data-testid="loader">
            <div className="custom-loader" />
          </div>
        )
      case apiStatusConstants.failure:
        return <FailureView onRetry={fetchUserProfile} />
      case apiStatusConstants.success:
        return <Profile profileData={profileData} isMyProfile={false} />
      default:
        return null
    }
  }

  return (
    <div className="user-details-page">
      <Header />
      <div className="user-details-content">{renderContent()}</div>
    </div>
  )
}

export default UserDetails
