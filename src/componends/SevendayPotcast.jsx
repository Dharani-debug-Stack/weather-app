import { useEffect, useState } from "react"
import { FaSun } from "react-icons/fa";

const SevendayPotcast = ({ location }) => {
  const [fiveDays, setFiveDays] = useState(null)
  const api_key = "ca2260cfccdbf393583af0a1cef6160b";

  useEffect(() => {
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${api_key}&units=metric`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('City not found or API error.');
        } return res.json()
      })
      .then((item) =>

        setFiveDays(item.list))
  }, [location])

  
  if (!fiveDays) {
    return (
      <div className='text-gray-500 p-4 md:text-white text-center md:hidden'>
        <p>Loading Potcast data...</p>
        <p>Please enter a valid location.</p>
      </div>
    );
  }
  const dailyForecast = fiveDays.filter(item => item.dt_txt.includes("12:00:00"))

  return (
    <>
      <div className="border m-4 rounded-xl">
        <h1 className="font-bold text-white text-xl m-4">5-Day Forecast</h1>

        {dailyForecast.map((day,index)=>
        ( <div className="border m-1 p-2 rounded-xl flex justify-between gap-10 items-center bg-blue-400">
          <div className="flex items-center flex-col ">
            <div className="flex  items-center ">
              <img src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`} className="w-10 h-10" alt="imag"></img>
              <p className="font-bold text-white">{new Date(day.dt_txt).toLocaleDateString('en-US', { weekday: 'long' })}</p>
            </div>
            <p className="text-purple-200">party cloud</p>
          </div>
          <div className="text-purple-200 items-center flex gap-2">
          <div className="flex items-center"><FaSun className="text-yellow-200"/>  <p>  {day.main.temp}°C</p></div>
          <p>{day.main.humidity}%</p>
            <p>{day.main.feels_like}°C</p>
          </div>
        </div>

       ) )}
       
      </div>
    </>
  )
}
export default SevendayPotcast