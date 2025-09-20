import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp(){
    let [weatherInfo,setWeatherInfo]=useState({
        city:"Delhi",
        temp:25.92,
        tempMax:26.87,
        tempMin:24.9,
        humidity:70,
        feelsLike:26.4,
        weather:"broken clouds",
    });
    let updatateInfo=(newInfo)=>{
        // console.log(newInfo);
        setWeatherInfo(newInfo);
    };
    return (
        <div>
            <h2 style={{textAlign:"center"}}>Weather Widget</h2>
            <SearchBox updatateInfo={updatateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}