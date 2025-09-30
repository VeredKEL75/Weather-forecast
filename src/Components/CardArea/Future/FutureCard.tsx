import "./FutureCard.css";

interface ForecastCardProps {
    date: string;
    maxTemp: number;
    condition: string;
    icon: string;
}
export function FutureCard({ date, maxTemp, condition, icon }: ForecastCardProps) {
    
    const getWeatherColor = () => {
        const cond = condition.toLowerCase();
        
        if (cond.includes('sunny') || cond.includes('clear')) {
            return '#fff9e6';
        } else if (cond.includes('cloud') || condition.includes('Partly Cloudy')) {
            return '#e8eef2';
        } else if (cond.includes('rain') || cond.includes('drizzle')) {
            return '#e3f2fd';
        } else if (cond.includes('snow')) {
            return '#f5f5ff';
        } else if (cond.includes('thunder') || cond.includes('storm')) {
            return '#e0e0e8';
        } else {
            return '#f0f9ff';
        }
    };

    return (
        <div className="FutureCard" style={{ backgroundColor: getWeatherColor() }}>
            <p className="date">{date}</p>
            <img src={icon} alt="forecast icon" />
            <p className="temp">{maxTemp}°C</p>
            <p className="condition">{condition}</p>
        </div>
    );
}