import { useState, useEffect } from "react";
import Header from "./header";
import Prayer from "./prayer";
function App() {
  const [city, setCity] = useState("cairo");
  const [country, setCountry] = useState("Egypt");
  const [isloading, setIsLoading] = useState(false);
  const [prayers, setPrayers] = useState({});

 useEffect(() => {
    setIsLoading(true);
    fetch(
      `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=5`
    )
      .then((response) => response.json())
      .then((data) => {
        setPrayers(data.data.timings);
      })
      .catch((error) => console.error("Error fetching prayer times:", error))
      .finally(() => {
        setIsLoading(false);
      });
  }, [city, country]);

  const handleCityChange = (e) => {
    setCity(e.target.value);
  }


  return (
    <div className="App">
      <section
        className="h-screen bg-cover bg-center flex items-center "
        style={{ backgroundImage: 'url("/bg.jpg")' }}
      >
        <div className="bg-custom-dark backdrop-blur-sm w-96 p-8 rounded border border-border
             mx-auto md:mr-48">
          <Header handleCityChange={handleCityChange}/>
          <div className="border border-custom-dark rounded mt-8 mb-8"></div>
          {isloading ? (
            <h2 className="text-white text-center">Loading...</h2>
          ) : (
            prayers.Fajr && (
              <>
                <Prayer title="الفجر" time={prayers.Fajr} />
                <Prayer title="الظهر" time={prayers.Dhuhr} />
                <Prayer title="العصر" time={prayers.Asr} />
                <Prayer title="المغرب" time={prayers.Maghrib} />
                <Prayer title="العشاء" time={prayers.Isha} />
              </>
            )
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
