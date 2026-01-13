import React, { useContext } from "react";
import { MovieContext } from "./MovieContext";

// function MovieCard({ movieTitle, posterPath }) {

function MovieCard({ movieObj }) {
  //function MovieCard({ movieObj, handleAddToWatchList, watchList }) {
  const { watchList, handleAddToWatchList ,DeleteFromWatchList} = useContext(MovieContext);
  function isMovieInWatchList() {
    for (let i = 0; i < watchList?.length; i++) {
      if (watchList[i].id === movieObj.id) {
        return true; // change button to cross
      }
    }
    return false; // added to my WatchList
  }
  return (
    <div>
      {/* <div class="text-2xl text-center font-bold">
        <h1> Trending Movies</h1>
      </div> */}
      <div className="flex justify-evenly">
        <div
          className="h-[25vh] w-[20vh] m-[15px] bg-cover bg-center rounded-2xl text-white text-center"
          style={{
            //backgroundImage: `url(https://image.tmdb.org/t/p/original/g96wHxU7EnoIFwemb2RgohIXrgW.jpg)`,
            backgroundImage: `url(https://image.tmdb.org/t/p/original/${movieObj?.poster_path})`,
          }}
        >
          {isMovieInWatchList() ? (
            <div
              onClick={() => DeleteFromWatchList(movieObj)}
              className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60"
            >
              &#10060;
            </div>
          ) : (
            <div
              onClick={() => handleAddToWatchList(movieObj)}
              className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60"
            >
              &#128525;
            </div>
          )}

          <div className="relative z-10 m-2 px-2 py-1 bg-orange-400/70 text-black text-sm font-semibold rounded">
            {/* m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60 */}

            {movieObj?.title}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
