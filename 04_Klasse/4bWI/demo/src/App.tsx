import './App.css'
import { LikeButton } from './components/LikeButton'
import { UserBadge } from './components/UserBadge'

function App() {


  return (
    <>
      <h1>test</h1>
      <UserBadge username="Hans" isOnline={true} role="super" />
      <LikeButton />
      <LikeButton />

    </>
  )
}

export default App
