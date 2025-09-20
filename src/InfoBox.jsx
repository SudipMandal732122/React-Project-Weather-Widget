import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import "./InfoBox.css";

export default function InfoBox({info}){
    const HOT_URL="https://static.vecteezy.com/system/resources/previews/043/036/622/non_2x/hot-weather-in-summer-season-with-high-temperature-heat-wave-of-sun-with-thermometer-free-vector.jpg";
    const COLD_URL="https://static.vecteezy.com/system/resources/thumbnails/014/459/796/small/winter-season-scene-merry-christmas-snow-background-3d-illustration-glowing-snowflakes-falling-winter-landscape-blue-sky-snowstorm-empty-space-for-product-design-free-vector.jpg";
    const RAIN_URL="https://previews.123rf.com/images/carbo82/carbo821206/carbo82120600086/14194625-icon-rainy-weather.jpg";
    
    return(
        <div className="InfoBox"> 
            <div className='cardContainer'>
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        component="img"
                        alt="green iguana"
                        height="140"
                        image={ 
                            info.humidity>80 ? RAIN_URL
                            :info.temp<15 ? COLD_URL : HOT_URL
                        }
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city} { 
                                info.humidity>80 ? <ThunderstormIcon/>
                                :info.temp<15 ? <AcUnitIcon/> : <SunnyIcon/>
                            }
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                            <p>Temperature = {info.temp}&deg;C</p>                       
                            <p>humidity = {info.humidity}</p>
                            <p>Min Temp = {info.tempMin}&deg;C</p>                       
                            <p>Max Temp = {info.tempMax}&deg;C</p>   
                            <p>
                                The Weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;C
                            </p>                    
                        </Typography>
                    </CardContent>
                </Card> 
            </div>          
        </div>
    );
}