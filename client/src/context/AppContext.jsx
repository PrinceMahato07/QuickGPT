import { createContext , useState, useContext, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { dummyUserData, dummyChats } from "../assets/assets";


const AppContext = createContext()

export const AppContextProvider =({children}) => {

    const navigate = useNavigate()                   
    const [user, setUser] = useState(null);
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    const fetchUser = async () => {                        // yeh function hai that will fetch the user whenever the components get loaded // pr yaha jo likhe hai yeh bas user ko set karega 
        setUser(dummyUserData)
    }

    const fetchUsersChats = async () => {            // yeh fetchUsersChats function ko hum likhe hai taki hum dummy chats ko show kara paye 
        setChats(dummyChats);
        setSelectedChat(dummyChats[0])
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
    }, [user])

    useEffect(() => {             // hume fetchUser function ko use krne ke liye hum isko likhenge taki jab bhi function execute ho toh components get loaded 
        fetchUser()
    },[])



    const value = {
        navigate, user, setUser, fetchUser, chats, setChats, selectedChat,setSelectedChat, theme, setTheme
    }     // so ab hum yeh sare data ko kisi bhi components mai use kr sakte hai using context api 

    return (
        <AppContext.Provider value = {value}>
        {children}
        </AppContext.Provider>
    )
}

export const useAppContext =() => useContext(AppContext)             // ab hum iss context se koi bhi data lene ke liye hum yeh useAppContext ko use karenge // and ab isko hum main.jsx file mai import karenge 



