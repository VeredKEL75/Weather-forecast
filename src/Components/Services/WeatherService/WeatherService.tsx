import axios from "axios";
import { store } from "../../Redux/Store/Store";
import { appConfig } from "../../Util/AppConfig/AppConfig";
import "./WeatherService.css";
import type { WeatherModel } from "../../Models/WeatherModel";
import type { ForecastModel } from "../../Models/ForcastModel";

export class WeatherService {
      public async getWeather(name: string): Promise<WeatherModel> {
        //if product exists in global state bring it from there 
        const city = store.getState().weatherModel.find(c => c.location?.name === name)
        if (city) return city;

        //else go to server fetch it 
        const response = await axios.get<WeatherModel>(appConfig.weatherUrl + name);

        const dbCity = response.data;
        return dbCity;

    }
public async getForecast(name: string): Promise<WeatherModel> {
        //if product exists in global state bring it from there 
        const city = store.getState().forecastModel.find(c => c.location?.name === name)
        if (city) return city;

        //else go to server fetch it 
        const response = await axios.get<ForecastModel>(appConfig.getForecastUrl(name));

        const dbForecast = response.data;
        return dbForecast;

    }


    

}

export const weatherService = new WeatherService();
