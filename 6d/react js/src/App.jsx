import "./App.css";
import { useState } from "react";
import axios from "axios";

function App() {
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [temp, setTemp] = useState(0);

  const handleChange = (e) => {
    setCity(e.target.value);
  };
  const handleChangeCountry = (e) => {
    setCountry(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const weather = await axios.get(
        'https://p2pclouds.up.railway.app/v1/learn/weather?city=${city}'
      );
      setTemp(weather.data.current.temp_c);
    } catch (error) {
      console.error("Error fetching the weather data", error);
    }
    alert(city)
  };
  return (
    <>
      {temp}
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text" placeholder="City" name="city" onChange={handleChange} />
        <button type="submit">Submit</button>
        <input type="text" placeholder="Country" name="country" onChange={handleChangeCountry} />
      </form>
    </>

  );
}
export default App;
