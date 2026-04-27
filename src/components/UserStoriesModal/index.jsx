import {CloseIcon} from '../Icons'
import './index.css'

const UserStoriesModal = ({story, onClose}) => {
  if (!story) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose}>
          <CloseIcon size={22} />
        </button>
        <img
          src={story.story_url}
          alt="user story"
          className="modal-story-img"
        />
        <p className="modal-story-name">{story.user_name}</p>
      </div>
    </div>
  )
}

export default UserStoriesModal
