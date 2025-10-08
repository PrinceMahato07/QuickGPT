import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import { Route, Routes, useLocation } from 'react-router-dom'
import ChatBox from './components/ChatBox'
import Credits from './pages/Credits'
import Community from './pages/Community'
import { assets } from './assets/assets'
import './assets/prism.css'                          // yaha hum prism package ka prism.css file ko import kr rahe hai  // prism package ko hum message.jsx file mai install kiye hai
import Loading from './pages/Loading'            // yaha loading.jsx file ko importy kiye hai
import { useAppContext } from './context/AppContext'
import Login from './pages/Login'
import {Toaster} from 'react-hot-toast'

const App = () => {

  const {user, loadingUser} = useAppContext()       // yeh hum likhe hai login.jsx mai login form banane ke baad

  const [isMenuOpen, setIsMenuOpen ] = useState(false)      //  yaha hum yeh state define kiye hai taki humare website ka sidebar mai jo close icon banaye hai chote screen ke liye wo work kare 
  const {pathname} = useLocation()

  if(pathname === '/loading' || loadingUser) return <Loading />           //  isse hum loading page ko yaha set kr diye hai and use kiye hai loading.jsx file ko ab loading animation show hoga 

  return (
    <>
    <Toaster />
    {!isMenuOpen && <img src = {assets.menu_icon} className='absolute top-3 left-3 w-8 h-8 cursor-pointer md:hidden not-dark:invert' onClick={()=>setIsMenuOpen (true)}/>}         {/* agr user chote screen mai sidebar ko open krna chahe toh uske liye yeh icon hai  */}
    {user ? (
      <div className='dark:bg-gradient-to-b from-[#242124] to-[#000000] dark:text-white'>            {/* isse humare page ka background color black ho jayega and text white ho jayega and yeh tailwindcss ka styling hai jisko hum classname se use krte hai */}
        <div className='flex h-screen w-screen'>
          <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}/>
          <Routes>
            <Route  path='/' element={<ChatBox />} />          {/* yaha yeh path='/' mera home page hai or iss home page mai hum chatbox.jsx wale file ko use kiye hai */}
            <Route  path='/credits' element={<Credits />} />    {/*  yaha yeh path='/credits' mera credits ke liye page hai or iss credits page mai hum credits.jsx wale file ko use kiye hai */}   
            <Route  path='/community' element={<Community />} />    {/*  yaha yeh path='/community' mera community ke liye page hai jaha hum sara images ko show krwa sakte hai sabke liye or iss community page mai hum community.jsx wale file ko use kiye hai */}   
          </Routes>
        </div> 
      </div>
    ) : (
      <div className='bg-gradient-to-b from-[#242124] to-[#000000] flex items-center justify-center h-screen w-screen'>
        <Login />
      </div>
    )}

    </>
  )
};

export default App



// hume apna project run krne ke liye sabse pehle client folder ke andar aana parega jiske liye hhum terminal mai => cd client likhenge uske baad hum => npm run dev likhenge terminal mai and backend ke liye => cd server likhenge terminal mai and then => npm run server 