import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { AppContextProvider } from './context/AppContext.jsx'               // yaha yeh hum ApPContext.jsx file se import kiye hai



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </BrowserRouter>,
)



// ab yaha pe AppContextProvider variable ko  use kiye hai hum jo ki AppContext.jsx file ka hai taki hum context file se kuch bhi access kar sakte hai kisi bhi file mai