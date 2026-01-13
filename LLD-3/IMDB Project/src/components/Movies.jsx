import React, { useEffect, useState } from "react";
import Banner from "./Banner";
import MovieCard from "./MovieCard";
import axios from "axios";
import Pagination from "./Pagination";

//function Movies({handleAddToWatchList,watchList}) {
  function Movies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [maxPage , setMaxPage] = useState(null)

  function pageNext() {
    if(page<maxPage){
    setPage(page + 1);
    }
  }
  function pagePrevious() {
    if (page > 1) {
      setPage(page - 1);
    }
  }

  useEffect(() => {
    async function fetchMovies() {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/now_playing?api_key=0b9a886403fcf2b61fc9fbde796114a3&language=en-US&page=${page}`
      );

      setMovies(response.data.results);
      setMaxPage(response.data.total_pages)
    }
    fetchMovies();
  }, [page]);

  console.log(movies);

  return (
    <div>
      <Banner />
      <div className="text-2xl text-center font-bold">
        <h1> Trending Movies</h1>
      </div>
      <div className="flex flex-wrap m-5 gap-3">
        {/* <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard /> */}
        {movies &&
          movies.map((movie) => {
            return (
              <MovieCard
                // key={movie.id}
                // movieTitle={movie.title}
                // posterPath={movie.poster_path}
                movieObj={movie}
                // handleAddToWatchList={handleAddToWatchList}
                // watchList={watchList}
              />
            );
          })}
      </div>
      <div>
        <Pagination prevFn={pagePrevious} nextFn= {pageNext} pageNo={page}/>
      </div>
    </div>
  );
}

export default Movies;
