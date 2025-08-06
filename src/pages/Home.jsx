import Main from "../components/Main"
import Navbar from "../components/Navbar"


const Home = () => {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-[('/bg_img.png')] bg-cover bg-center">
        <Navbar />
        <Main />
      </div>
    </>
  )
}

export default Home
