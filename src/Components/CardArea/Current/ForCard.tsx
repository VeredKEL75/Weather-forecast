import type { WeatherModel } from "../../Models/WeatherModel";
import "./ForCard.css";

interface WeatherCardProps {
    weather: WeatherModel;
}
export function ForCard({ weather }: WeatherCardProps) {

    const getWeatherColor = () => {
        const condition = weather.current?.condition?.text || '';

        if (condition.includes('Sunny') || condition.includes('Clear')) {
            return '#fff9e6';
        } else if (condition.includes('Cloud') || condition.includes('Cloudy')) {
            return '#e8eef2';
        } else if (condition.includes('Rain') || condition.includes('Drizzle')) {
            return '#e3f2fd';
        } else if (condition.includes('Snow')) {
            return '#f5f5ff';
        } else if (condition.includes('Thunder') || condition.includes('Storm')) {
            return '#e0e0e8';
        } else {
            return '#f0f9ff';
        }
    };

    return (
        <div className="ForCard" style={{ backgroundColor: getWeatherColor() }}>
            <div className="cardContent" >
                <h2>{weather.location?.name}</h2>
                <img src={weather.current?.condition?.icon} alt="weather icon" />
                <p>Temperature: {weather.current?.temp_c}°C</p>
                <p> {weather.current?.condition?.text}</p>
                <p>Humidity: {weather.current?.humidity}%</p>


            </div>
        </div>
    );
}