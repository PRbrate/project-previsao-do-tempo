import type { ForecastData, List } from "../../types/ForecastProps";
import "./ForecastInfo.css"

interface ForecastInfoProps{
    forecast?: ForecastData;
}

function ForecastInfo({ forecast } : ForecastInfoProps) {

    if (!forecast || !forecast.list) return <p>Carregando previsão...</p>;

    let dailyForecast: {[date : string] : List} = {}
    
    for(let forecastday of forecast?.list){
        const date = new Date(forecastday.dt * 1000).toLocaleDateString();

        if(!dailyForecast[date]){
            dailyForecast[date] = forecastday 
        }
    }
    const nextFiveDays = Object.values(dailyForecast).slice(1,6);

    function convertDate(date: number){
        const newDate = new Date(date * 1000).toLocaleDateString('pt-BR', {weekday: 'long', day: '2-digit'})
        return newDate
    }


  return (
    <div className="forecast-container">
      <h3>Prévisão dos Próximos 5 dias</h3>

      <div className="weather-list">
        {nextFiveDays.map((forecastDay) => (
          <div key={forecastDay.dt} className="weather-item">
            <p className="title">{convertDate(forecastDay.dt)}</p>
            <img
              src={`http://openweathermap.org/img/wn/${forecastDay.weather[0].icon}.png`}
            />
            <p className="decription">{forecastDay.weather[0].description}</p>
            <p>
              {forecastDay.main.temp_min.toPrecision(2)}ºC min /{" "}
              {forecastDay.main.temp_max.toPrecision(2)}ºC máx
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ForecastInfo;