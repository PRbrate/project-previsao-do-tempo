import { useState} from 'react'
import axios from 'axios';
import './App.css'
import WeatherInfo from './components/WeatherInfo/WeatherInfo';
import type { dataPropts } from './types/typesProps';
import ForecastInfo from './components/ForecastInfo/ForecastInfo';
import type { ForecastData } from './types/ForecastProps';

function App() {
  const [weather, setweather] = useState<dataPropts>();
  const [forecast, setForecast] = useState<ForecastData>();
  const [inputRef, setInputRef] = useState("");

  async function searchCity(){
    const key = "21449237144fed3464c7af3389767121";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${inputRef}&appid=${key}&lang=pt_br&units=metric`;
    const urlForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${inputRef}&appid=${key}&lang=pt_br&units=metric`;

    const response = await axios.get(url);

    const responseForecast= await axios.get(urlForecast);
    
    setweather(response.data);
    setForecast(responseForecast.data);
   }

  return (
    <div className='container'>
      <h1>PRbrate Previsão do Tempo</h1>
      <input
        onChange={(e) => setInputRef(e.target.value)}
        type="text"
        placeholder="digite a cidade"
      />
      <button onClick={searchCity}>Buscar</button>
      {weather &&  <WeatherInfo weather={weather} />}
      {forecast && <ForecastInfo forecast={forecast}/>}
    </div>
  );
}

export default App
