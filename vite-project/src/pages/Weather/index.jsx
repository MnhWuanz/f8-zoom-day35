import React from 'react';
import Navigation from '../../../components/Navigation';
import styles from '../Weather/weather.module.scss';
const weatherData = {
  hanoi: { city: 'Hà Nội', temp: 28, weather: 'Nắng', humidity: 65 },
  hcm: { city: 'TP.HCM', temp: 32, weather: 'Có mây', humidity: 78 },
  danang: { city: 'Đà Nẵng', temp: 30, weather: 'Mưa nhẹ', humidity: 82 },
};

const weatherIcons = {
  Nắng: '☀️',
  'Có mây': '☁️',
  'Mưa nhẹ': '🌧️',
  default: '🌡️',
};
export default function Weather() {
  const [cityKey, setCityKey] = React.useState('hanoi');
  const [info, setInfo] = React.useState(weatherData[cityKey]);

  const handleChange = (e) => {
    const key = e.target.value;
    setCityKey(key);
    setInfo(weatherData[key]);
  };

  const refreshWeather = () => {
    // Random lại temp và humidity (±5)
    const randomTemp = info.temp + Math.floor(Math.random() * 11 - 5);
    const randomHumidity = Math.min(
      100,
      Math.max(0, info.humidity + Math.floor(Math.random() * 11 - 5))
    );
    setInfo({ ...info, temp: randomTemp, humidity: randomHumidity });
  };

  const icon = weatherIcons[info.weather] || weatherIcons['default'];

  return (
    <div>
      <Navigation />
      <div className={styles.wrapper}>
        <h1>Weather App</h1>

        <select value={cityKey} onChange={handleChange}>
          <option value="hanoi">Hà Nội</option>
          <option value="hcm">TP.HCM</option>
          <option value="danang">Đà Nẵng</option>
        </select>
        <button onClick={refreshWeather}>Làm mới</button>

        <div className={styles.card}>
          <h2>
            {info.city} {icon}
          </h2>
          <p>
            <b>Nhiệt độ:</b> {info.temp} °C
          </p>
          <p>
            <b>Thời tiết:</b> {info.weather}
          </p>
          <p>
            <b>Độ ẩm:</b> {info.humidity} %
          </p>
        </div>
      </div>
    </div>
  );
}
