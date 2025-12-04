import React from 'react'
import searchIcon from '../Assets/search.png'
import clearIcon from '../Assets/clear.png'
import windIcon from '../Assets/wind.png'
import humidityIcon from '../Assets/humidity.png'
import { useState } from 'react'
export const Weather = () => {
  const[city,setCity]=useState("")
  const[err,setErr]=useState(null)
  const[weather,setWeather]=useState(null)
  const API_KEY = "7e70077dbf1b83aa2e9a1429492e41db";
  const fetchWeather = async () => {
    try {
      let response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if(!response.ok){
        throw new Error("city is not found")
      }
      let data=await response.json()
      console.log(data);
      setWeather({
        name: data.name,
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        wind: data.wind.speed,
        condition: data.weather[0].main,
      })
    } catch (err) {
      setErr(err.message);
    }
  }
  // fetchWeather()
  return (
    <div className='weather'>
        <div className='searchBar'>
            <input type="text" placeholder='Enter city name'
            onChange={(e)=>setCity(e.target.value)}
              onKeyDown={(e) => {
              if (e.key === "Enter") {
                fetchWeather();
              }
                }}
            />
            {/* <img src="/Assets/search.png" alt="search" /> */}
            <img src={searchIcon} alt="search" onClick={fetchWeather}/>
        </div>{/* Search Bar */}
        {err && <p style={{color:"red"}}>{err}</p>}
        <img src={clearIcon} alt="clear" className='weather-icon' />
        <p className='temperature'>{weather?`${weather.temp}°C`:"--°C"}</p>
        <p className='location'>{weather? weather.name:"----"}</p>
        <div className='weatherDetails'>
          <div className='col'>
            <img src={humidityIcon} alt="humidity" />
            <div className='humidity'>
              <p>{weather ? `${weather.humidity}%` : "--%"}</p>
              <span>Humidity</span>
            </div>{/* Humidity */}
          </div>{/* Col */}
          <div className='col'>
            <img src={windIcon} alt="wind" />
            <div className='wind'>
              <p>{weather?`${weather.wind} km/h`:"--"}</p>
              <span>Wind Speed</span>
            </div>{/* Wind Speed */}
          </div>{/* Col */}
        </div>{/* Weather Details */}
    </div> 
  )
}
