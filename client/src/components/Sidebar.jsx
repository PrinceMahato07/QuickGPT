import React, {useState} from 'react'
import {useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import moment from 'moment';                          //  hum time ko thik se show karwane ke liye ek npm ka package ko use kr rahe hai jo ki hai moment => npm i moment uske baad hum iss package ko import kr rahe hai yaha pe or isko niche mai use kiye hai 
import toast from 'react-hot-toast';


const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {             // app.jsx file mai jo 

  const {chats, setSelectedChat, theme, setTheme, user, navigate, createNewChat, axios, setChats, fetchUsersChats, setToken, token } = useAppContext()   // yaha hum appContext.jsx file ko use kr rahe hai or usme jo hum usestate function banaye thae usme yeh sara chiz ko likhe thae usko bhi yaha use kr rahe hai
  const [search, setSearch] = useState('');              // yeh search box ke liye usestate ko define kiye hai and yahi isme he  hum search history bhi dekh sakte hai 


  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    toast.success('Logged out successfully')
  }

  const deleteChat = async (e, chatId) => {
    try {
      e.stopPropagation()
      const confirm = window.confirm('Are you sure you want to delete this chat ?')
      if(!confirm ) return
      const { data } = await axios.post('/api/chat/delete', {chatId}, {headers: {Authorization: token}})
      if(data.success){
        setChats(prev => prev.filter(chat => chat._id !== chatId))
        await fetchUsersChats()
        toast.success(data.message)
      }
    } catch (error) {
        toast.error(error.message)
    }
  }


  return (
    <div className= {`flex flex-col h-screen min-w-72 p-5 dark:bg-gradient-to-b from-[#242124]/30 to-[#000000]/30 border-r border-[#80609F]/30 backdrop-blur-3xl transition-all duration-500 max-md:absolute left-0 z-1 ${!isMenuOpen && 'max-md:-translate-x-full'}`}>        {/* yeh styling hai humare slide bar ka logo ka and sidebar ko close krne ke liye bhi yaha ismenuopen ko use kiye hai */}
      { /* yaha hum Logo banayenge niche */ }

      <img src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} alt = ""
      className= 'w-full max-w-48' /> 

      { /* yaha hum New chat ke liye button banayenge niche */ }
      <button onClick={createNewChat} className='flex justify-center items-center w-full py-2 mt-10 text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-sm rounded-md cursor-pointer'>       {/* yeh styling hai humare new chat button ka  */}
        <span className='mr-2 text-xl'>+</span> NewChat
      </button>    


      { /* yaha hum search box banayenge niche jaha hum search history bhi dekh sakte hai */ }
      <div className= 'flex items-center gap-2 p-3 mt-4 border border-gray-400 dark:border-white/20 rounded-md'>         {/* yeh styling hai humare search chat ka  */}   
        <img src={assets.search_icon} className='w-4 not-dark:invert' alt="" />
        <input onChange={(e) => setSearch(e.target.value.trim())} value={search} type="text" placeholder='Search Conversations' className='text-xs placeholder:text-gray-400 outline-none' />            {/* yaha onChange property bhi use kiye hai taki jab bhi hum kuch search kare toh usko apne aap search state mai save kr de */}
      </div>



      {/* yaha hum recent chats show karwa rahe hai */}
      {chats.length > 0 && <p className='mt-4 text-sm'>Recent Chats</p>}          {/* yaha hum chats ko use kiye hai jo ki upar likhe hai useAppContext wale line mai and isko hum useAppContext.jsx file mai defien kiye thae  */}
      <div className='flex-1 overflow-y-scroll mt-3 text-sm space-y-3'>            {/* yaha iss div mai hum list of chat ka title show karwayenge  */}
        {
          chats.filter((chat) => chat.messages[0] ? chat.messages[0]?.content.toLowerCase().includes(search.toLowerCase()): chat.name.toLowerCase().includes(search.toLowerCase())).map((chat)=> (           //       {/* yaha hum map method bhi use kiye hai kyu ki yeh hume array return karega */}  
            <div onClick={()=> {navigate('/'); setSelectedChat(chat); setIsMenuOpen(false)}} key={chat._id} className='p-2 px-4 dark:big-[#57317C]/10 border border-gray-300 dark:border-[#80609F]/15 rounded-md cursor-pointer flex justify-between group'> 
              <div>
                <p className='truncate w-full'>
                  {chat.messages.length > 0 ? chat.messages[0].content.slice(0,32) : chat.name}
                </p>  
                <p className='text-xs text-gray-500 dark:text-[#B1A6C0]'>
                  {moment(chat.updatedAt).fromNow()}       {/* isse hum time show karwa rahe hai humare chat ka ki kab search kiye thae */}           
                </p>
              </div>
              <img src={assets.bin_icon} className='hidden group-hover:block w-4 cursor-pointer not-dark:invert' alt="" 
              onClick={e=> toast.promise(deleteChat(e, chat._id), {loading:'deleting....'})}  />              {/* yaha isse humare serach history mai har ek ke pas ek delete ke loye icon show karega */}
            </div>
          ))  
        }
      </div>


      {/* yaha hum community images show karwane ke liye ek button banayenge onClick function use krke */}
      <div onClick={() => {navigate('/community'); setIsMenuOpen(false)}} className='flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'>    {/* yaha onClick function ko use kiye hai and jaise he hum click karenge iss button pe toh hum community wale route pe pohoch jayenge */}
        <img src={assets.gallery_icon} className='w-4.5 not-dark:invert' alt="" />      {/* yaha hum gallery ka icon ko show karwaye hai */}
        <div className='flex flex-col text-sm'>
          <p>Community Images</p>               {/* yeh text show hoga button pe */}         
        </div>
      </div>


      {/* yaha hum Credit Purcahse ka option denge or isme bhi community image ke tarah onClick function use karenge */}
      <div onClick={() => {navigate('/credits'); setIsMenuOpen(false)}} className='flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'>    {/* yaha onClick function ko use kiye hai and jaise he hum click karenge iss button pe toh hum credits wale route pe pohoch jayenge */}
        <img src={assets.diamond_icon} className='w-4.5 dark:invert' alt="" />      {/* yaha hum purchase karne ke liye diamond ka icon ko show karwaye hai */}
        <div className='flex flex-col text-sm'>
          <p>Credits : {user?.credits}</p>               {/* yaha hum Credits show karwayenge ki kitna credit hai user ke pas jo free use kar payega */}  
          <p className='text-xs text-gray-400'>Purchase credits to use QuickGPT</p>       
        </div>
      </div>


      {/* yaha hum Dark Toggle Mode ka option denge */}
      <div className='flex items-center justify-between gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md'>    {/* yeh dark mode toggle karne ke liye likhe hai div */}
        <div className='flex items-center gap-2 text-sm'>
          <img src={assets.theme_icon} className='w-4 not-dark:invert' alt="" />      {/* yaha hum gallery ka icon ko show karwaye hai */}
          <p>Drak Mode</p>
        </div>
        {/* yaha hum toggle ke liye button bana rahe hai niche  */}
        <label className='relative inline-flex cursor-pointer'>                
          <input onChange={()=> setTheme(theme === 'dark' ? 'light': 'dark')} type="checkbox" className="sr-only peer" checked={theme === 'dark'} />          {/* yaha hum onClick function ko use kiye hai and isme condition lagaye hai jisse jab hum ispe click karenge toh light to dark and dark to light mode switc hoga */}      
          <div className='w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600 transition-all'> </div>
          <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full tansition-transform peer-checked:translate-x-4'></span>
        </label>         
      </div>



      {/* yaha hum User Account show karwayenge */}
      <div className='flex items-center gap-3 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer group'>    {/* yaha hum user Account ka name show krwane ke liye banaye hai div */}
        <img src={assets.user_icon} className='w-7 rounded-full' alt="" />      {/* yaha hum user ka icon ko show karwaye hai */}
        <p className='flex-1 text-sm dark:text-primary truncate'>{user ? user.name: 'Login your account'}</p>             {/* yaha hum user ka username show karwa rahe hai */}  
        {user && <img onClick={logout} src={assets.logout_icon} className='h-5 cursor-pointer hidden not-dark:invert group-hover:block'/>}            {/* yaha hum logout ka icon ko show karwaye hai wo bhi jab hum ispe hover karenge tab he show hoga yeh icon*/}   
      </div>


      <img onClick = {()=> setIsMenuOpen(false)} src={assets.close_icon} className='absolute top-3 right-3 w-5 h-5 cursor-pointer md:hidden not-dark:invert' alt="" />         {/* yaha hum close icon show karwaye hai pr yeh jab screen size medium hoga tab he show karega jisse humara yeh slidebar show na kare */}

    </div>
  )
}

export default Sidebar          





               
      {/*  */}      
      
       
      