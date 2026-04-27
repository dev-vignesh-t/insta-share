import {useState} from 'react'
import Header from '../Header'
import UserStories from '../UserStories'
import PostsList from '../PostsList'
import './index.css'

const Home = () => {
  const [searchInput, setSearchInput] = useState('')
  const [submittedSearch, setSubmittedSearch] = useState(undefined)

  const onSearchInput = value => {
    setSearchInput(value)
  }

  const onSearchSubmit = () => {
    setSubmittedSearch(searchInput)
  }

  return (
    <div className="home-page">
      <Header
        searchInput={searchInput}
        onSearchInput={onSearchInput}
        onSearchSubmit={onSearchSubmit}
      />
      <div className="home-content">
        {!submittedSearch && <UserStories />}
        <PostsList searchQuery={submittedSearch} />
      </div>
    </div>
  )
}

export default Home
