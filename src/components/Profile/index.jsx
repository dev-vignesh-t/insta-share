import {GridIcon, CameraIcon} from '../Icons'
import './index.css'

const Profile = ({profileData, isMyProfile}) => {
  const {
    user_name: userName,
    profile_pic: profilePic,
    followers_count: followersCount,
    following_count: followingCount,
    posts_count: postsCount,
    user_bio: userBio,
    user_id: userId,
    posts,
    stories,
  } = profileData

  const altProfileText = isMyProfile ? 'my profile' : 'user profile'
  const altStoryText = isMyProfile ? 'my story' : 'user story'
  const altPostText = isMyProfile ? 'my post' : 'user post'

  return (
    <>
      <div className="profile-header-section">
        <img src={profilePic} alt={altProfileText} className="profile-pic" />
        <div className="profile-info">
          <h2 className="profile-username">{userName}</h2>
          <div className="profile-stats">
            <div className="profile-stat-item">
              <span className="profile-stat-count">
                {postsCount || (posts && posts.length) || 0}
              </span>
              <span className="profile-stat-label">posts</span>
            </div>
            <div className="profile-stat-item">
              <span className="profile-stat-count">{followersCount}</span>
              <span className="profile-stat-label">followers</span>
            </div>
            <div className="profile-stat-item">
              <span className="profile-stat-count">{followingCount}</span>
              <span className="profile-stat-label">following</span>
            </div>
          </div>
          <p className="profile-user-id">{userId}</p>
          <p className="profile-bio">{userBio}</p>
        </div>
      </div>

      {stories && stories.length > 0 && (
        <ul className="profile-stories-row">
          {stories.map(story => (
            <li key={story.id}>
            <img
              src={story.image}
              alt={altStoryText}
              className="profile-story-img"
            />
            </li>
          ))}
        </ul>
      )}

      <hr className="profile-posts-divider" />

      <h3 className="profile-posts-heading">
        <GridIcon size={18} />
        Posts
      </h3>

      {posts && posts.length === 0 ? (
        <div className="no-posts-container" data-testid="noPosts">
          <div className="no-posts-icon-wrapper">
            <CameraIcon size={48} color="#a0aec0" />
          </div>
          <h1 className="no-posts-text">No Posts</h1>
        </div>
      ) : (
        <ul className="profile-posts-grid">
           { posts.map(post => (
              <li key={post.id}>
              <img
                src={post.image}
                alt={altPostText}
                className="profile-post-img"
              />
              </li>
            ))}
            </ul>
      )}
    </>
  )
}

export default Profile
