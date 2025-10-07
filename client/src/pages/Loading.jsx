import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const Loading = () => {

  const navigate = useNavigate()      // isko hum path set krne ke liye use kr rahe hai jaise niche jaha navigate ko use kiye hai th waha pe hum => / ko as a path bheje hai 
  const {fetchUser} = useAppContext()

  useEffect(()=> {
    const timeout = setTimeout(()=> {
      navigate('/')
    }, 8000)  // yeh 8000 mili sec hai toh isse 8sec ke baad homepage pe land ho jayenge 
    return ()=> clearTimeout(timeout)
  },[])




  return (
    <div className='bg-gradient-to-b from-[#531B81] to-[#29184B] backdrop-opacity-60 flex items-center justify-center h-screen w-screen text-white txt-2xl'>
      <div className='w-10 h-10 rounded-full border-3 border-white border-t-transparent animate-spin'>          {/*  isse loading ke liye circle wala loader ban jayega  */}

      </div>
    </div>
  )
}

export default Loading
