import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Movies from "./components/Movies";
import WatchList from "./components/WatchList";
import { MovieContext } from "./components/MovieContext";
import MoodSelector from "./components/MoodSelector";

function App() {
  const [watchList, setWatchList] = useState([]);

  function handleAddToWatchList(movieObj) {
    let updatedWatchList = [...watchList, movieObj];
    setWatchList(updatedWatchList);
    localStorage.setItem("watchListMovies", JSON.stringify(updatedWatchList));
  }

  function DeleteFromWatchList(movieObj) {
    const updatedWatchList = watchList.filter(
      (movie) => movie.id !== movieObj.id
    );

    setWatchList(updatedWatchList);
    localStorage.setItem("watchListMovies", JSON.stringify(updatedWatchList));
  }

  useEffect(() => {
    const movieList = localStorage.getItem("watchListMovies");
    setWatchList(JSON.parse(movieList) || []);
  }, []);
  return (
    <MovieContext.Provider
      value={{
        watchList,
        handleAddToWatchList,
        DeleteFromWatchList,
        setWatchList,
      }}
    >
      <div>
        <BrowserRouter>
          <div>
            <Navbar />
          </div>

          <Routes>
            <Route
              path="/"
              // element={
              //   <Movies
              //     handleAddToWatchList={handleAddToWatchList}
              //     watchList={watchList}
              //   />
              // }
              element={<Movies />}
            />
            {/* <Route
              path="/watchlist"
              element={
                <WatchList watchList={watchList} setWatchList={setWatchList} />
              }
            /> */}
            <Route path="/watchlist" element={<WatchList />} />
            <Route path="/mood" element={<MoodSelector />} />
          </Routes>
        </BrowserRouter>
      </div>
    </MovieContext.Provider>
  );
}

export default App;
