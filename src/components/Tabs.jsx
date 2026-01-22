import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice';

const Tabs = () => {
    const tabs =['photos','videos','gif']
    const dispatch = useDispatch();
    const activeTab = useSelector((state)=>state.search.activeTab);
  return (
    <div className='flex gap-5 p-10'>
        {tabs.map((elem,idx)=>{
           
           return (<button
            className={` ${(activeTab==elem?'bg-blue-500 text-white':'bg-gray-500')} transition-all duration-500 ease-in-out cursor-pointer active:scale-95 
            px-5 py-2 rounded uppercase  `} 
            onClick={()=>{
                dispatch(setActiveTab(elem))
            }}
            key={idx}>
                {elem}</button>)
        })}
      
    </div>
  )
}

export default Tabs
