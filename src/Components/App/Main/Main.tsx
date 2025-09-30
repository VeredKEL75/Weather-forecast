import { useState } from "react";
import "./Main.css";
import { cities } from "../../Util/Cities";
import type { WeatherModel } from "../../Models/WeatherModel";
import { weatherService } from "../../Services/WeatherService/WeatherService";
import type { ForecastModel } from "../../Models/ForcastModel";
import { FutureCard } from "../../CardArea/Future/FutureCard";
import { ForCard } from "../../CardArea/Current/ForCard";

export function Main() {

    const [selectedCity, setSelectedCity] = useState(cities[0]);
    const [weather, setWeather] = useState<WeatherModel | null>(null);
    const [forecast, setforecast] = useState<ForecastModel | null>(null);

    async function displayWeather() {
        const result = await weatherService.getWeather(selectedCity);
        setWeather(result);
    }
    async function displayForecast() {
        const result = await weatherService.getForecast(selectedCity);
        setforecast(result);
    }

    return (
        <div className="Main">
            <div className="searchBar">
                <label>Search Your City </label>
                <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                    {cities.map((city, index) => (
                        <option key={index} value={city}>{city}</option>
                    ))}
                </select>
                <button onClick={() => {
                    displayWeather();
                    displayForecast();
                }}>Search</button>
            </div>
            {weather && (
                <div className="CityInfo">
                    <ForCard weather={weather} />

                    <div className="forecastStyle ">
                        {forecast?.forecast?.forecastday.map((day, index) => (
                            <FutureCard
                                key={index}
                                date={day.date}
                                maxTemp={day.day.maxtemp_c}
                                condition={day.day.condition.text}
                                icon={day.day.condition.icon}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>);
}
