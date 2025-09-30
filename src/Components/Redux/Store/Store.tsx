import { configureStore } from "@reduxjs/toolkit";
import type { WeatherModel } from "../../Models/WeatherModel";
import { weatherSlice } from "../weatherSlice/weatherSlice";
import type { ForecastModel } from "../../Models/ForcastModel";
import { forecastSlice } from "../ForecastSlice/ForecastSlice";

export type AppState = {
    weatherModel: WeatherModel[];
    forecastModel: ForecastModel[];
}

export const store = configureStore<AppState>({
    
  reducer: {
    weatherModel: weatherSlice.reducer,
    forecastModel: forecastSlice.reducer
  },
});


