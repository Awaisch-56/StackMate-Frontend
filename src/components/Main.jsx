import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AppContent } from '../context/AppContext'

const Header = () => {
  const { userData } = useContext(AppContent)
  const navigate = useNavigate()

  const handleGetStarted = () => {
    if (userData) {
      navigate('/user-data')
    } else {
      navigate('/login')
    }
  }

  return (
    <div className="flex flex-col items-center mt-20 px-4 text-center text-gray-800">
      <img src={assets.header_img} alt="header" className='w-36 h-36 rounded-full mb-6' />
      <h1 className='flex items-center gap-2 text-xl sm:text-3xl font-semibold mb-2'>
        Hey {userData ? userData.name : 'Developer'}!
        <img src={assets.hand_wave} alt="icon" className='w-8 aspect-square' />
      </h1>
      <h2 className='text-3xl sm:text-5xl font-semibold mb-4'>Welcome to our App</h2>
      <p className='mb-8 max-w-md'>
        Let’s start with a quick tour. You’ll find a complete form and list setup for all your CRUD needs.
        Tap Start App to get going!
      </p>
      <button
        className="border border-gray-500 rounded-full px-8 py-2 hover:bg-gray-100 transition-all cursor-pointer text-gray-800"
        onClick={handleGetStarted}
      >
        Get Started
      </button>
    </div>
  )
}

export default Header
