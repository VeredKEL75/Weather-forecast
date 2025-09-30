class AppConfig {
     
public readonly weatherUrl = `https://api.weatherapi.com/v1/current.json?key=90e4d595fd8742179dc104815250605&q=`;
public getForecastUrl(city: string): string {
        return `https://api.weatherapi.com/v1/forecast.json?key=49766b5882c44ee8a0341421250705&q=${city}&days=7&aqi=no&alerts=no`;
    } 
}

export const appConfig = new AppConfig();



