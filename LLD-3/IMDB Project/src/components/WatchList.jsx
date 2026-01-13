import React, { useContext, useEffect } from "react";
import { useState } from "react";
import { genreids } from "../utlities";
import { MovieContext } from "./MovieContext";

function WatchList() {
  //function WatchList({ watchList, setWatchList }) {
  const { watchList, setWatchList } = useContext(MovieContext);
  const [search, setSearch] = useState("");
  const [genreList, setGenreList] = useState([]);
  const [currGenre, setCurrGenre] = useState("All Genres");

  // console.log(search)

  function handleAscending() {
    let sortAscending = watchList.sort((movieObjA, movieObjB) => {
      return movieObjA.vote_average - movieObjB.vote_average;
    });
    setWatchList([...sortAscending]);
  }

  function handleDescending() {
    let sortDescending = watchList.sort((movieObjA, movieObjB) => {
      return movieObjB.vote_average - movieObjA.vote_average;
    });

    setWatchList([...sortDescending]);
  }

  function handlePopularityAscending() {
    let sortAscending = watchList.sort((movieObjA, movieObjB) => {
      return movieObjA.popularity - movieObjB.popularity;
    });
    setWatchList([...sortAscending]);
  }

  function handlePopularityDescending() {
    let sortDescending = watchList.sort((movieObjA, movieObjB) => {
      return movieObjB.popularity - movieObjA.popularity;
    });

    setWatchList([...sortDescending]);
  }

  useEffect(() => {
    let temp = watchList.map((movieObj) => {
      return genreids[movieObj.genre_ids[0]];
    });

    let uniqueGenres = new Set(temp);
    const genres = ["All Genres", ...uniqueGenres];
    setGenreList(genres);
  }, [watchList]);

  function handleFilter(genre) {
    console.log(genre);
    setCurrGenre(genre);
  }

  //// ===== Delete =====
  function handleDelete(movieObj) {
    const updatedWatchList = watchList.filter(
      (movie) => movie.id !== movieObj.id
    );
    setWatchList(updatedWatchList);
    localStorage.setItem("watchListMovies", JSON.stringify(updatedWatchList));
  }

  return (
    <div>
      {/* {Filter} */}
      <div className="flex m-8">
        {genreList.map((genre) => (
          <div
            onClick={() => handleFilter(genre)}
            className={
              currGenre == genre
                ? "mx-4 flex justify-center items-center bg-blue-400 h-[3rem] w-[9rem] text-white font-bold border rounded-xl"
                : "flex justify-center items-center h-[3rem] w-[9rem] bg-gray-400/50 rounded-xl text-white font-bold mx-4"
            }
          >
            {genre}
          </div>
        ))}
      </div>
      {/* Search Bar */}
      <div className="flex justify-center my-10">
        <input
          className="h-[3rem] w-[18rem] bg-gray-200 px-4 outline-none border border-slate-600"
          placeholder="Search Movies"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {/* This is the watchlist table */}
      <div className="m-8">
        <table className="w-full  border-collapse">
          <thead className="border border-gray-900 bg-gray-100">
            <tr>
              <th className="px-4 py-2">Poster</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-6 py-3 whitespace-nowrap text-center ">
                <i
                  onClick={handleAscending}
                  className="fa-solid fa-arrow-up m-2"
                ></i>
                Ratings{" "}
                <i
                  onClick={handleDescending}
                  className="fa-solid fa-arrow-down m-2"
                ></i>
              </th>
              <th className="px-6 py-3 whitespace-nowrap text-center ">
                <i
                  onClick={handlePopularityAscending}
                  className="fa-solid fa-arrow-up m-2"
                ></i>
                Popularity{" "}
                <i
                  onClick={handlePopularityDescending}
                  className="fa-solid fa-arrow-down m-2"
                ></i>
              </th>
              <th className="px-4 py-2">Genre</th>
              <th className="px-4 py-2">Delete Movies</th>
            </tr>
          </thead>
          <tbody>
            {/* SEARCH IMPLEMENTATION*/}
            {watchList
              .filter((movie) => {
                if (currGenre == "All Genres") {
                  return true;
                } else {
                  return genreids[movie.genre_ids[0]] == currGenre;
                }
              })
              .filter((movie) =>
                movie.title.toLowerCase().includes(search.toLowerCase())
              )
              .map((movie) => (
                <tr className="text-center border-b-2 border-gray-300">
                  <td className="flex justify-center px-4 py-4">
                    <img
                      className="h-24 w-40 rounded-md object-fit shadow"
                      src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                      alt="poster"
                    />
                  </td>
                  <td className="px-6 py-4 font-medium">{movie.title}</td>
                  <td className="px-6 py-4 text-center">
                    {" "}
                    {movie.vote_average}{" "}
                  </td>
                  <td className="px-6 py-4 text-center"> {movie.popularity}</td>
                  <td>{genreids[movie.genre_ids[0]]}</td>
                  {/* <td>{genreids[movie.genre_ids[0]]},{genreids[movie.genre_ids[1]]},{genreids[movie.genre_ids[2]]}</td> */}
                  <td>
                    <button
                      onClick={() => handleDelete(movie)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete{" "}
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default WatchList;
