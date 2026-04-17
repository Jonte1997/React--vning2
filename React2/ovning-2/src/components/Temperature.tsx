import { useState } from "react";

function Temperature() {
  const [temperature, setTemperature] = useState(20);

  function increaseTemperature() {
    setTemperature(temperature +1);

  }

  function decreaseTemperature() {
    setTemperature (temperature -1);
  };

  return (
    <div>
      <h2>Temperatur</h2>

      <p>Temperatur: {temperature}°C</p>

      <button onClick={increaseTemperature}>Öka</button>
      <button onClick={decreaseTemperature}>Minska</button>
    </div>
  );
}

export default Temperature;