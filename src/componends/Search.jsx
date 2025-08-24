import React, { useState } from 'react'
import {FaMapMarkerAlt,FaSpinner} from 'react-icons/fa'
const Search = ({search,setlocation,location,setSearch}) => {

  function handleLocationName()
  {
    setlocation (search)
    setSearch('')
  }
  
  return (
   <div className='flex justify-between items-center rounded-3xl p-2 my-10 w-11/12 mx-auto md:w-96 border  text-black md:text-white'>
      
      {/* Location Icon and Text */}
      <p className='flex items-center text-sm sm:text-base'>
        <FaMapMarkerAlt className='mr-2' />
       {location}
      </p>

      {/* Input Field */}
    <div className='items-center flex  p-2 outline-none rounded-2xl bg-gray-200 placeholder:text-gray-500 text-black ml-4'>  <input onChange={(e)=>setSearch(e.target.value)}
        type="text"
        className='outline-none bg-transparent'
       value={search}
        placeholder='Search city or location...'
      /> <span><FaSpinner onClick={handleLocationName}/></span></div>
    </div>
  )
}

export default Search
