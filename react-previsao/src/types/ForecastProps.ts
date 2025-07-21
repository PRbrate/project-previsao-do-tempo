import type { coord, main, weather } from "./typesProps";

export interface ForecastData{
    city: City;
    list: List[];

}

export interface List {
  dt: number;
  dt_txt: string;
  main: main;
  visibility: number;
  weather: weather[];
}

export interface City{
    id: number;
    coord: coord;
    country: string;
    name: string;
    population: number;
    timezone: number
}