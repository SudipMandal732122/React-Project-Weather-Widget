import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox({updatateInfo}){
    let [city,setcity]= useState("");
    let [error,SetError]=useState(false);

    const API_URL="https://api.openweathermap.org/data/2.5/weather"
    const API_KEY="131922851296c7262536538055b8441b";

    let getWeatherInfo= async ()=>{
        try{
            let response= await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse=await response.json();
            const result={
                city:city,
                temp:jsonResponse.main.temp,
                tempMax:jsonResponse.main.temp_max,
                tempMin:jsonResponse.main.temp_min,
                humidity:jsonResponse.main.humidity,
                feelsLike:jsonResponse.main.feels_like,
                weather:jsonResponse.weather[0].description,
            };
            // console.log(result);
            return result;
        }catch(err){
            throw err;
        }
    };

    let handelChange=(event)=>{
        setcity(event.target.value);
    };

    let handelSubmit= async (event)=>{
        event.preventDefault();
        // console.log(city);
        setcity("");
        try{
            let newInfo= await getWeatherInfo();
            updatateInfo(newInfo);
            SetError(false);
        }catch(err){
            SetError(true);
        }
    };

    return (
        <div className="searchBox">
            <form onSubmit={handelSubmit}>
                <TextField 
                    id="city" 
                    label="City Name" 
                    variant="outlined" 
                    required 
                    value={city}
                    onChange={handelChange}
                />
                <br></br>
                <br></br>
                <Button variant="contained" type='submit'>Search</Button>
            </form>
            {
                error && <p style={{color:"red"}}>No such place exit in our API!</p>
            }
        </div>
    )
}