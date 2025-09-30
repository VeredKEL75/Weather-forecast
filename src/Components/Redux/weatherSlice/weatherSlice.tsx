import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { WeatherModel } from "../../Models/WeatherModel";

 
function initWeather(_currentState:WeatherModel[], action:PayloadAction<WeatherModel>):WeatherModel[]{
    return [action.payload];
}


// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error

export const weatherSlice = createSlice<WeatherModel[]>({
    name: "weatherSlice",  //The name of the slice 
    initialState: [], //initial value for product array 
    reducers: { initWeather},
});
