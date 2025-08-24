import React, { useState } from 'react'
import {FaLeaf, FaSun, FaCar, FaRunning, FaBus, FaUmbrellaBeach, FaBug} from "react-icons/fa"

const Lifestyle = () => {
 const [item,setitem]=useState([
    {
        icon:<FaLeaf/>,
        desc:"Very Low Pollen Count"
    },
     {
        icon:<FaSun/>,
        desc:"Use Oil Control Products"
    },
     {
        icon:<FaCar/>,
        desc:"Not suitable for car washing"
    },
     {
        icon:<FaRunning/>,
        desc:"suitable for indoor work"
    },
     {
        icon:<FaBus/> ,
        desc:"Good Traffic condions"
    },
     {
        icon:<FaUmbrellaBeach/>,
        desc:"Not suitable for a trip"
    },
     {
        icon:<FaBug/>,
        desc:"Some mosquitoes"
    },
    
 ])
  return (
    <div>
      <div className='border rounded-xl p-4  m-4'>
    <p className='text-lg text-white'>Lifestyle tips</p>
    <div className='border'></div>
    <div className='grid grid-cols-3'>
   {item.map((data,index)=>
{
    return  <div className='flex flex-col justify-center items-center text-white m-2 p-1' key={index}>
        <p >{data.icon}</p>
 <p >{data.desc}</p>
  </div>
})}
     
     
     
     
      </div>
      </div>
      
    </div>
  )
}

export default Lifestyle
