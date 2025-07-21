export interface dataPropts {
  base: string;
  clouds: clouds;
  cod: number;
  coord: coord;
  dt: number;
  id: number;
  main: main;
  name: string;
  sys: sys;
  timezone: number;
  visibility: number;
  wind: wind;
  weather: weather[];
}

export interface clouds{
    all : number
}

export interface coord{
    lat: number;
    lon: number;
}

export interface main{
    feels_like: number;
    grnd_level: number;
    humidity: number;
    pressure: number;
    sea_level: number;
    temp: number;
    temp_max: number;
    temp_min: number;
}

export interface sys{
    country: string;
    id: number;
    sunrise: number;
    sunset: number;
    type: number;
}

export interface weather{
    description: string;
    icon: string;
    id: number;
    main: string;
}

export interface wind{
    deg: number;
    speed: number;
}