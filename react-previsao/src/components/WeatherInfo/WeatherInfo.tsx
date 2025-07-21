import type { dataPropts } from "../../types/typesProps";
import "./WeatherInfo.css"

interface WeatherInfoProps {
  weather?: dataPropts;
}

function WeatherInfo({weather}: WeatherInfoProps) {

  return (
    <div className="weather-container">
      <h2>{weather?.name}</h2>
      <div className="weather-info">
        <img src={`http://openweathermap.org/img/wn/${weather?.weather[0].icon}.png`} />
        <p className="temperature">{weather?.main.temp.toPrecision(2)}ºC</p>
      </div>
      
      <p className="description">{weather?.weather[0].description}</p>
      
      <div className="details">
        <p>Sensação Termica: {weather?.main.temp.toPrecision(2)}ºC</p>
        <p>Umidade: {weather?.main.humidity}%</p>
        <p>Pressão: {weather?.main.pressure} hPa</p>
      </div>
    </div>
  );
}

export default WeatherInfo;