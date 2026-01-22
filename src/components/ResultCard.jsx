import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {
  const dispatch = useDispatch()

    const addToCollection = () => {

    dispatch(addCollection(item))
    dispatch(addedToast())
    }


  return (
    <div className='w-80 h-80 relative bg-white rounded-xl overflow-hidden'>
   <a href={item.url} target='_blank'className='h-full'> 
          {item.type === 'photo'?<img src={item.src} alt={item.title} className='w-full h-full object-cover rounded'/>:''}
        {item.type === 'video'?<video autoPlay loop muted src={item.src} className='w-full h-full object-cover rounded '></video>:''}
        {item.type === 'gif'?<img src={item.src} alt={item.title} className='w-full h-full object-cover rounded'/>:''}
      </a>
     <div id='bottom' className='text-white flex gap-2 justify-between items-center w-full py-6 px-4 absolute bottom-0'>
        <h2 className='text-lg font-semibold capitalize h-14 overflow-hidden'>{item.title}</h2>
        <button onClick={()=>{
            addToCollection(item)
        }}
         className='bg-indigo-600 text-white rounded px-3 py-2 font-medium cursor-pointer active:scale-95'>Save</button>
     </div>
    </div>
  )
}

export default ResultCard
