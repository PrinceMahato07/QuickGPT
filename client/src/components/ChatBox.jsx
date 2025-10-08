import React, { useEffect, useRef, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import Message from './Message'
import toast from 'react-hot-toast'

const ChatBox = () => {

  const containerRef = useRef(null)

  const {selectedChat, theme, user, axios, token, setUser} = useAppContext()      //    yaha hum chat ko useAppContext se la rahe hai 

  const [messages, setMessages] = useState([])               //   yaha hum messages ko ko nikal rahe hai appContext se or usko define kr de rahe hai state mai 
  const [loading, setLoading] = useState(false)            //   yaha yeh loading ke liye state banaye hai means jab tak ai result dega kisi question ka tab tak jo loading hoga uske liye state define kiye hai 
  const [prompt, setPrompt] = useState('')
  const [mode, setMode] = useState('text')
  const [isPublished, setIsPublished] = useState(false)

  // const onSubmit = async (e) => {
  //   try {
  //     e.preventDefault()
  //     if(!user) return toast('Login to send message')
  //       setLoading(true)
  //       const promptCopy = prompt
  //       setPrompt('')
  //       setMessages(prev => [...prev, {role: 'user', content: prompt, timestamp: Date.now(), isImage: false}])

  //       const {data} = await axios.post(`/api/message/${mode}`, {chatId: selectedChat._id, prompt, isPublished}, {headers: {Authorization: token}})

  //       if(data.success){
  //         setMessages(prev => [...prev, data.reply])

  //         // decrease credits
  //         if (mode === 'image'){
  //           setUser(prev => ({...prev, credits: prev.credits -2}))
  //         }else{
  //           setUser(prev => ({...prev, credits: prev.credits -1}))
  //         }
  //       }else {
  //         toast.error(data.message)
  //         setPrompt(promptCopy)
  //       }
  //     } catch (error) {
  //       toast.error(error.message)
  //     }finally{
  //       setPrompt('')
  //       setLoading(false)
  //   }
  // }

  //BLACKBOX AI KA HAI 
  const onSubmit = async (e) => {
  e.preventDefault();
  if (!prompt.trim()) return toast('Enter a prompt first');  // Extra check for empty
  if (!user) {
    toast('Login to send message');
    return;  // Yeh properly stop karega
  }

  try {
    setLoading(true);
    const promptCopy = prompt;  // Copy bana le
    setPrompt('');  // Clear immediately for UX
    setMessages(prev => [...prev, { role: 'user', content: promptCopy, timestamp: Date.now(), isImage: false }]);  // promptCopy use kar

    const { data } = await axios.post(`/api/message/${mode}`, { 
      chatId: selectedChat._id, 
      prompt: promptCopy,  // Copy use kar
      isPublished 
    }, { 
      headers: { Authorization: token } 
    });

    if (data.success) {
      setMessages(prev => [...prev, data.reply]);
      // Decrease credits
      const creditCost = mode === 'image' ? 2 : 1;
      setUser (prev => ({ ...prev, credits: prev.credits - creditCost }));
    } else {
      toast.error(data.message || 'Something went wrong');
      setMessages(prev => prev.filter(msg => msg.content !== promptCopy));  // User message remove kar de agar fail
      setPrompt(promptCopy);  // Restore prompt
    }
  } catch (error) {
    console.error('Submit error:', error);  // Log for debugging
    toast.error(error.response?.data?.message || error.message || 'Network error');
    setMessages(prev => prev.filter(msg => msg.content !== promptCopy));  // Remove failed user message
    setPrompt(promptCopy);  // Restore
  } finally {
    setLoading(false);
    
  }
};

  useEffect(() => {           //  iske help se hum messages ko show krwayenge
    if(selectedChat){
      setMessages(selectedChat.messages || [])
    }else{
     setMessages([])
    }
  },[selectedChat])

  useEffect(() => {
    if(containerRef.current){
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      })
    }
  },[messages, loading]);

  return (
    <div className='flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40'>
      {/*  chat messages */}
      <div ref={containerRef} className='flex-1 mb-5 overflow-y-scroll'>
        {messages.length === 0 && (
          <div className='h-full flex flex-col items-center justify-center justify-center gap-2 text-primary'>
            <img src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} alt="QuickGPT Logo" className='w-full max-w-56 sm:max-w-68'/>       {/*   yaha hum apne chatbox wale page ka logo ko set kr rahe hai  */}
            <p className='mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white'>Ask me anything.</p>            {/*    and yaha hum jo text show karwayenge apne logo ke niche wo hai  */}
          </div>
        )}


        {messages.map((message, index)=> <Message key={index} message={message}/> )}            {/*   yaha hum message.jsx file ko use krke waha se message ko yaha show karwayenge */}

        {/* Three Dots Loading. Ab hum loading animation banayenge jo ki tab show hoga jab user kuch search karega toh jab tak ai uska response bhejega tab tak yeh 3 dot response show hoga  */}
        {
          loading && (
            <div className='loader flex items-center gap-1.5'>
              <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>       {/* yeh har ek individual dot ka styling hai  */}
              <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>         {/* yeh har ek individual dot ka styling hai  */}
              <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>              {/* yeh har ek individual dot ka styling hai  */}
          </div>
        )}
      </div>

      {mode === 'image' && (
        <lable className ='inline-flex items-center gap-2 mb-3 text-sm mx-auto'>
          <p className='text-xs'>Publish Generated Image to Community </p>
          <input type='checkbox' className='cursor-pointer' checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)}/>
        </lable>
      )}

      

      {/*  Prompt Input box. isme user prompt dalega ai ke liye taki wo iss prompt ka response bheje toh iske liye hum search input bana rahe hai  */}
      <form onSubmit={onSubmit} className='bg-primary/20 dark:bg-[#583C79]/30 border border-primary border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-2xl p-3 pl-4 mx-auto flex gap-4 items-center'>
        <select onChange={(e) =>setMode(e.target.value)} className='text-sm pl-3 pr-2 outline-none'>
          <option className= 'dark:bg-purple-900' value="text">Text</option>          {/* yeh text input lene ke liye hai  */}
          <option className= 'dark:bg-purple-900' value="image">Image</option>          {/* yeh image input lene ke liye hai  */}
        </select>
        <input onChange={(e)=>setPrompt(e.target.value)} value={prompt} type="text" placeholder=" Type your prompt here..." className='flex-1 w-full text-sm outline-none ' required/>
        <button type="submit" disabled={loading || !prompt.trim()}>
          <img src={loading ? assets.stop_icon : assets.send_icon} className='w-8 cursor-pointer' alt="Send" />
        </button>
      </form>

      
    </div>
  )
};

export default ChatBox;


// // iss file se hum apna website ka jo main page hai uska code hai. jaha pe hum search karenge ai se or isshe page mai hai  Ask Me Anything wala message show ho raha hai 


