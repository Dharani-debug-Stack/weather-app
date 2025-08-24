import React, { useEffect, useState } from 'react';
import { FaSun, FaCloudSun, FaWater, FaWind, FaEye, FaTachometerAlt } from 'react-icons/fa';

const Weather = ({ location }) => {
  // Correct initial state: Use null to clearly indicate no data has been fetched yet.
  const [weather, setWeather] = useState(null);
  
  
  const api_key = "ca2260cfccdbf393583af0a1cef6160b";

  useEffect(() => {
  

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${api_key}&units=metric`)
      .then((res) => {
        // Handle API errors gracefully (e.g., 404 Not Found)
        if (!res.ok) {
          throw new Error('City not found or API error.');
        }
        return res.json();
      })
      .then((data) => {
        // Set the state with the full data object
        setWeather(data);
      })
      .catch((error) => {
        console.error("Fetch error:", error);
        setWeather(null); // Reset state on error to handle invalid location
      });
  }, [location, api_key]); 

  
  if (!weather) {
    return (
      <div className='text-gray-500 p-4 md:text-white text-center md:hidden'>
        <p>Loading weather data...</p>
        <p>Please enter a valid location.</p>
      </div>
    );
  }

  

  return (
    // Add 'w-full' for full width on small screens and 'max-w-md' to constrain on larger ones.
    <div className='flex flex-col w-full md:w-3/4 mx-auto p-4 border border-purple-300 shadow-2xl rounded-2xl md:text-white'>
      
      {/* Top Section */}
      <div className='flex justify-between items-center mb-4'>
        {/* Correctly access the temperature and description */}
        <p><FaSun className='w-5 text-yellow-200 inline' /> {weather.main.temp}°C {weather.weather[0].description}</p>
        <p>Feels like {weather.main.feels_like}°C</p>
      </div>
      
      <hr className="border-gray-500 my-2" />

      {/* Details Section */}
      <div className='flex justify-between items-center flex-wrap gap-y-4 my-4'>
        
        {/* Humidity */}
        <div className='flex flex-col items-center min-w-[20%]'>
          <div className='flex items-center gap-2'>
            <FaWater className='text-blue-500' />
            <p>Humidity</p>
          </div>
          <p>{weather.main.humidity}%</p>
        </div>
        
        {/* Wind Speed - Correctly access from the 'wind' object */}
        <div className='flex flex-col items-center min-w-[20%]'>
          <div className='flex items-center gap-2'>
            <FaWind className='text-green-300' />
            <p>Wind</p>
          </div>
          <p>{weather.wind.speed} m/s</p>
        </div>
        
        {/* Visibility - Correctly access from the 'visibility' property */}
        <div className='flex flex-col items-center min-w-[20%]'>
          <div className='flex items-center gap-2'>
            <FaEye className='text-purple-400' />
            <p>Visibility</p>
          </div>
          <p>{weather.visibility / 1000} km</p>
        </div>
        
        {/* Pressure */}
        <div className='flex flex-col items-center min-w-[20%]'>
          <div className='flex items-center gap-2'>
            <FaTachometerAlt className='text-yellow-600' />
            <p>Pressure</p>
          </div>
          <p>{weather.main.pressure} hPa</p>
        </div>
      </div>
      
      <hr className="border-gray-500 my-2" />

      {/* Sunrise/Sunset Section - These need to be fetched and formatted */}
      <div className='flex justify-between items-center text-yellow-200 mt-4'>
        <p className='flex items-center gap-2'>🌍 Latitude  {weather.coord.lat}</p>
        <p className='flex items-center gap-2'> 🌐Longitude  {weather.coord.lon}</p>
      </div>
    </div>
  );
};

export default Weather;