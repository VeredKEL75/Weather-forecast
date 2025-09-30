import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ForecastModel } from "../../Models/ForcastModel";


function initForecast(_currentState:ForecastModel[], action:PayloadAction<ForecastModel>):ForecastModel[]{
    return [action.payload];
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error

export const forecastSlice = createSlice<ForecastModel[]>({
    name: "forecastSlice",  //The name of the slice 
    initialState: [], //initial value for product array 
    reducers: { initForecast },
});
