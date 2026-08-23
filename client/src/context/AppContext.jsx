import { createContext , useState, useContext, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { dummyUserData, dummyChats } from "../assets/assets";
import axios from 'axios';      //   yaha hum axios package ko import kr rahe hai 
import toast from "react-hot-toast";


axios.defaults.baseURL = import.meta.env.VITE_SERVER_URL;


const AppContext = createContext()

export const AppContextProvider = ({children}) => {

    const navigate = useNavigate()                   
    const [user, setUser] = useState(null);
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [token, setToken] = useState(localStorage.getItem('token') || null)
    const [loadingUser, setLoadingUser] = useState(true)


    const fetchUser = async () => {                        // yeh function hai that will fetch the user whenever the components get loaded // pr yaha jo likhe hai yeh bas user ko set karega 
        try {
            const {data} = await axios.get('/api/user/data',{headers: { Authorization: token } })
            if(data.success){
               setUser(data.user)
            }else{
               toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }finally{
            setLoadingUser (false)
        }
    }

    const createNewChat = async () => {
        try {
            if(!user) return toast('Login to create a new chat') 
            navigate('/')
            const {data} = await axios.get('/api/chat/create', {headers: {Authorization: token}})
            await fetchUsersChats()
        } catch (error) {
            toast.error(error.message)
        }
    }

    const fetchUsersChats = async () => {            // yeh fetchUsersChats function ko hum likhe hai taki hum dummy chats ko show kara paye 
        try {
            const {data} = await axios.get('/api/chat/get',{headers: {Authorization: token}})
            if(data.success){
                setChats(data.chats)
                // If the user has no chats, create one
                if(data.chats.length === 0){
                    await createNewChat();   // jab user login karega and uske pas koi new chat nhi hoga toh automatically new chat generate hojayega 
                    return fetchUsersChats()
                }else{
                    setSelectedChat(data.chats[0])
                }
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
    

    useEffect(() => {              // yeh useEffect hum theme ko use krne ke liye bannaye hai 
        if(theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else{
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme)   //  abhi tak toggle button kaam nhi kar raha tha pr iss line ko likhne ke baad toggle button kaam kar raha hai kyu ki theme ko localStorage mai save krwa diye hai
    }, [theme])

    useEffect(() => {                    // hume fetchUserChats function ko use krne ke liye hum isko likhenge and jab user logged in ho tab
        if(user) {
            fetchUsersChats()
        }
        else{
            setChats([])
            setSelectedChat(null)
        }
    }, [user?._id])

    useEffect(() => {             // hume fetchUser function ko use krne ke liye hum isko likhenge taki jab bhi function execute ho toh components get loaded 
        if(token){
            fetchUser()
        }else{
            setUser(null)
            setLoadingUser(false)
        }
    },[token])



    const value = {
        navigate, user, setUser, fetchUser, chats, setChats, selectedChat,setSelectedChat, theme, setTheme, createNewChat, loadingUser, fetchUsersChats, token, setToken, axios
    }     // so ab hum yeh sare data ko kisi bhi components mai use kr sakte hai using context api 

    return (
        <AppContext.Provider value = {value}>
        {children}
        </AppContext.Provider>
    )
}

export const useAppContext =() => useContext(AppContext)             // ab hum iss context se koi bhi data lene ke liye hum yeh useAppContext ko use karenge // and ab isko hum main.jsx file mai import karenge 

