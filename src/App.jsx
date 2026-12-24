import UserProfile from './components/UserProfile/index'

const userDetails = {
  imgUrl: 'https://assets.ccbp.in/frontend/react-js/esther-howard-img.png',
  name: 'Aarush',
  role: 'Software Developer',
}
const App = () => <UserProfile userDetails={userDetails} />

export default App
