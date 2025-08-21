import { useEffect,useState   } from 'react'
import './App.css'
import {useDispatch} from "react-redux"
import authService from "./appwrite/auth"
import {login,logout} from "./store/authSlice"
import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"
function App() {
  // console.log(import.meta.env.VITE_APPWRITE_URL)
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(()=>{
    authService.getcurrentuser()
    .then(userData=>{
      if(userData){
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    })
    .finally(setLoading(false))
  })

  return !loading? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray '>
      <div className='w-full block'>
        <Header/>
        {/* Outlet */}
        <Footer/>
      </div>
    </div>    
  ):null;
}

export default App
