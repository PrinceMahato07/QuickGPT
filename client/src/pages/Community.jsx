import React, { useEffect, useState } from 'react'
import { dummyPublishedImages } from '../assets/assets'
import Loading from './Loading'             // yaha loading.jsx file ko importy kiye hai
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Community = () => {

  const [images, setImages] = useState([])    // yaha hum yeh image ke liye state banaye hai taki images store ho sake.   
  const [loading, setLoading] = useState(true)       // yaha hum yeh loading ke liye state banaye hai taki jab tak images store nhi hoga tab tak yeh loading animation show hoga isliye true likhe hai 
  const {axios} = useAppContext()


  const fetchImages = async () => {            //  isse hum images ko fetch kr sake isliye yeh function banaye hai.  yaha image fetch krna means ki hum jo infuture jo bhi image ko generate karwayenge ai se wo sare images ko community mai store karwana hai 
    // setImages(dummyPublishedImages)            // yaha hum jo dummy images ko store krke rakhe hai wo show karwayenge community wale page mai toh usko he yah ause kiye hai 
    // setLoading(false)                      // or ek bar images fetch ho jayenge toh loading band ho jayega.  
    try {
      const {data} = await axios.get('/api/user/published-images')
      if (data.success) {
        setImages(data.images)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message || 'Failed to fetch images')
    }
    setLoading(false)
  }


  useEffect(()=> {
    fetchImages()        //  yaha hum fetchImages nam ka jo function banaye thae usko use kr rahe hai 
  },[])

  if(loading) return <Loading />        //  jab tak loading true rahega tab tak loading animation show hota rahega isliye yeh likhe hai or yaha pe hum loading.jsx file ko access krke loading animation ko use kr rahe hai


  return (
    <div className='p-6 pt-12 xl:px-12 2xl:px-20 w-full mx-auto h-full overflow-y-scroll'>
      <h2 className='text-xl font-semibold mb-6 text-gray-800 dark:text-purple-100'>Community Images</h2>

      {images.length > 0 ? (                //    isse hum images ko show krwayenge toh images.length se images la rahe hai yaha 
        <div className='flex flex-wrap max-sm:justify-center gap-5'>                        
          {images.map((item, index)=> (
            <a key={item.id || index} href={item.imageUrl} target='_blank' className='relative group block rounded-lg overflow-hidden border border-gray-200 dark:border-purple-700 shadow-sm hover:shadow-md transition-shadow duration-300'>         {/* yaha hum har image ko ek link banaye hai  */}
              <img src={item.imageUrl} alt="Community Image" className='w-full h-40 md:h-50 2xl:h-62 object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out' />                {/*  yaha hum har image ka url se uss iamge ko store karwa rahe hai and styling dal rahe hai  */}
              <p className='absolute bottom-0 right-0 text-xs bg-black/50 backdrop-blur text-white px-4 py-1 rounded-tl-xl opacity-0 group-hover:opacity-100 transition duration-300'>Created By {`${item.userName}`}</p>       {/*  yaha hum har ek image ko kisne create krwaya hai wo show karwa rahe hai  */}
            </a>
          ))}
        </div>         // iss div mai sare images ko show karwayenge community wale page mai 
      ): (
        <p className='text-center text-gray-600 dark:text-purple-200 mt-10'>No Images Available.</p>        // jab koi images nhi hoga community mai toh yeh show hoga or iske liye styling bhi hai
      )}
    </div>
  )
}

export default Community
