import './index.css'

const UserStory = ({story, onClick}) => {
  const {user_name: userName, story_url: storyUrl} = story
  return (
    <li className="user-story-item" onClick={() => onClick(story)}>
      <img src={storyUrl} alt="user story" className="user-story-img" />
      <p className="user-story-name">{userName}</p>
    </li>
  )
}

export default UserStory
