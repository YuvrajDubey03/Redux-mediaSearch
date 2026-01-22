import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';

const SearchBar = () => {
const [text, setText] = useState('')
const dispatch = useDispatch();



const submitHandler = (e)=>{
    e.preventDefault();
    dispatch(setQuery(text));

    setText('');

}


  return (
    <div>
     <form className='flex bg-(--c1) gap-5 py-10 px-10' onSubmit={(e)=>{submitHandler(e)}}>
        <input type="text" placeholder='Search anything' required className='border-2 w-full px-4 py-2 text-lg rounded outline-none 'value={text} 
        onChange={(e)=>setText(e.target.value)

        } />
        <button className=' active:scale-95 border-2 cursor-pointer  px-4 py-2 text-lg rounded outline-none '>Search</button>
     </form>
    </div>
  )
}

export default SearchBar
