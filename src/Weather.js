import axios from "axios";
import { useEffect, useState } from "react";

let axiosCancel=null
export default function WeatherCard() {  
   const [temp, setTemp] = useState({
    Number:null,
    description:"",
    mine:null,
    max:null,
    icon:null,
    cyite:null,
   });
  useEffect(() => {
    axios
  .get("https://api.openweathermap.org/data/2.5/weather?lat=24.7&lon=46.5&appid=bcf4d63cbc27e57cf3570d7305f6460f",
    {
      cancelToken : new axios.CancelToken((e)=>{
        axiosCancel=e
      })
    }
    )
  .then((response) => {
    const responsetemp = Math.round(response.data.main.temp - 273.15);
    const repponDescription = response .data .weather[0].description;
     const responseMine = Math.round(response.data.main.temp_min - 273.15);
     const responseMax = Math.round(response.data.main.temp_max - 273.15);
     const responseIcon = response.data.weather[0].icon;
     const reponseCyite = response.data.name;
    setTemp({
      Number: responsetemp,
      description: repponDescription,
      mine: responseMine,
      max: responseMax,
      icon: `https://openweathermap.org/img/wn/${responseIcon}@2x.png`,
      cyite: reponseCyite,

    });

  })
  .catch((error) => {
    console.error(error);
  })
  return()=>{

    axiosCancel()
  }
  }, []);
 

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#2f3e7c]">
      <div className="w-[500px] rounded-3xl shadow-2xl p-6 bg-gradient-to-br from-[#2d5cc9] to-[#4a7be8] text-white">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm opacity-70">{new Date().toLocaleDateString("ar-SA")}</p>
          <h2 className="text-2xl font-bold">{temp.cyite}</h2>
        </div>

        <hr className="border-white/20 mb-4" />

        {/* Main Content */}
        <div className="flex justify-between items-center">
          {/* Icon */}
          <img
            src={temp.icon}
            alt="weather"
            className="w-28"
          />

          {/* Temperature */}
          <div className="text-right">
            <h1 className="text-7xl font-light leading-none">{temp.Number}°C</h1>
            <p className="opacity-80">{temp.description}</p>
          </div>
        </div>

        {/* Min Max */}
        <div className="text-center mt-4 opacity-80">
          <p>{temp.mine} :الصغر  | °C {temp.max}°C:الكبرى </p>
        </div>
      </div>
    </div>
  );
}
