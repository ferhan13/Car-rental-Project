import { BrowserRouter } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import { useEffect, useState } from "react";
import fetchCars from "./utils/fetchCars";
import Warning from "./components/Warning";
import { CarType } from "./types";
import Card from "./components/Card";




const App = () => {
  const[cars, setCars] = useState<CarType[] | null>(null);
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    fetchCars()
    .then((data) => setCars(data))
    .catch(() => setIsError(true));
  }, []);

  console.log(isError, cars)
  return  ( 
    <BrowserRouter>
  <div className="min-h-screen text-white bg-[rgb(23,23,23)]">
    <Header />

    <Hero />

    <div className="mt-12 padding-x padding-y max-width">
      <div className="home__text-container">
        <h1 className="text-4xl font-extrabold">Araba Kataloğu</h1>
        <p>Beğenebileceğin arabaları keşfet</p>
        </div>

        <div className="home__filters">
          <SearchBar />

          <div className="home__filter-container">
            <Filter />
            <Filter />
          </div>    
             
      </div>
       
    

 {!cars ? (
  <Warning>Yükleniyor...</Warning>
) : isError ? (
  <Warning>Üzgünüz bir hata oluştu</Warning>
) : cars.length < 1 ? (
  <Warning>Aranılan kriterlere uygun araç bulunamadı</Warning>
) : (
 cars.length > 1 &&  ( 
  <section>
    <div className="home__cars-wrapper">
      {cars.map((car, i) => (
        <Card car={car} key={i}/>
      ))}
    </div>
  </section>
  )
)}

</div>
</div>
</BrowserRouter>
  );
};

export default App;
