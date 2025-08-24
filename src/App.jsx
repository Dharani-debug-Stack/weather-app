import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './componends/Header'
import Search from './componends/Search'
import Footer from './componends/Footer'
import ShowWeather from './componends/ShowWeather'
import Lifestyle from './componends/Lifestyle'
import SevendayPotcast from './componends/SevendayPotcast'
function App (){
  const [search,setSearch]=useState('')
  const [location,setlocation]=useState('Current Location')
  
  return (
    <>
     <Header/>
     <Search search={search} location={location} setlocation={setlocation} setSearch={setSearch}/>
     <div className='md:flex'>
      <div className="flex-grow">
     <ShowWeather location={location} />
     <Lifestyle/>
     </div>
     <div>
     <SevendayPotcast location={location}/>
     </div>
     </div>
     <Footer/>
    </>
  )
}

export default App
