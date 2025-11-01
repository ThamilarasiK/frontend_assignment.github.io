import React, { useEffect, useState } from "react";
import axios from "axios";
import Dropdown from "./components/Dropdown";
import BarChart from "./components/BarChart";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [cityData, setCityData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get("https://countriesnow.space/api/v0.1/countries/positions");
      const data = res.data?.data || [];
      setCountries(data.map((item) => item.name));
    } catch {
      setError("⚠️ Failed to load country list. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleCountryChange = async (e) => {
    const country = e.target.value;
    setSelectedCountry(country);
    setSelectedState("");
    setSelectedCity("");
    setCities([]);
    setCityData({});
    if (!country) return;

    setLoading(true);
    try {
      const res = await axios.post("https://countriesnow.space/api/v0.1/countries/states", {
        country,
      });
      const stateList = res.data?.data?.states || [];
      setStates(stateList.map((s) => s.name));

      const simulated = {};
      stateList.forEach(
        (s) => (simulated[s.name] = Math.floor(Math.random() * 100000000) + 1000000)
      );
      setCityData(simulated);
    } catch {
      setError("⚠️ Failed to load states for this country.");
    } finally {
      setLoading(false);
    }
  };

  const handleStateChange = async (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setSelectedCity("");
    setCityData({});

    if (!state) return;

    setLoading(true);
    try {
      const res = await axios.post("https://countriesnow.space/api/v0.1/countries/state/cities", {
        country: selectedCountry,
        state,
      });
      const cityList = res.data?.data || [];
      setCities(cityList);

      if (cityList.length === 0) {
        setError("⚠️ No cities found for this state.");
      } else {
        const populations = {};
        cityList.forEach(
          (c) => (populations[c] = Math.floor(Math.random() * 10000000) + 500000)
        );
        setCityData(populations);
        setError(null);
      }
    } catch {
      setError("⚠️ Failed to load cities for this state.");
    } finally {
      setLoading(false);
    }
  };

  const handleCityChange = (e) => {
    const city = e.target.value;
    setSelectedCity(city);

    if (city) {
      const population = cityData[city] || 0;
      setCityData({ [city]: population });
    } else if (selectedState) {
      const restored = {};
      cities.forEach(
        (c) => (restored[c] = Math.floor(Math.random() * 10000000) + 500000)
      );
      setCityData(restored);
    }
  };

  const handleBarClick = (cityName) => {
    if (!cityName) {
      if (selectedState && cities.length > 0) {
        const restored = {};
        cities.forEach(
          (c) => (restored[c] = Math.floor(Math.random() * 10000000) + 500000)
        );
        setCityData(restored);
      } else if (selectedCountry && states.length > 0) {
        const restored = {};
        states.forEach(
          (s) => (restored[s] = Math.floor(Math.random() * 100000000) + 1000000)
        );
        setCityData(restored);
      }
      return;
    }

    const population = cityData[cityName] || 0;
    setCityData({ [cityName]: population });
    setSelectedCity(cityName);
  };

  const handleRefresh = () => {
    setSelectedCountry("");
    setSelectedState("");
    setSelectedCity("");
    setCountries([]);
    setStates([]);
    setCities([]);
    setCityData({});
    fetchCountries();
  };

  const totalPopulation =
    Object.values(cityData).reduce((sum, val) => sum + (val || 0), 0) || 0;

  return (
    <div className="App fade-in">
      <h1>🌍 Global Population Dashboard</h1>

      <div className="dashboard-card fade-in">
        <div className="dropdown-container fade-in">
          <Dropdown
            label="Country"
            options={countries}
            value={selectedCountry}
            onChange={handleCountryChange}
          />
          <Dropdown
            label="State"
            options={states}
            value={selectedState}
            onChange={handleStateChange}
            disabled={!selectedCountry}
          />
          <Dropdown
            label="City"
            options={cities}
            value={selectedCity}
            onChange={handleCityChange}
            disabled={!selectedState}
          />
        </div>

        {loading && (
          <div className="spinner">
            <div className="loader"></div>
            <p>Loading data...</p>
          </div>
        )}

        {error && <p style={{ color: "red" }}>{error}</p>}

        {!loading && !error && Object.keys(cityData).length > 0 && (
          <div className="chart-container fade-in">
            <BarChart data={cityData} onCitySelect={handleBarClick} />
          </div>
        )}

        <button className="refresh fade-in" onClick={handleRefresh}>
          🔄 Refresh Data
        </button>

        {!loading && !error && totalPopulation > 0 && (
          <p className="total-pop fade-in">
            <strong>Total Population:</strong> {totalPopulation.toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
