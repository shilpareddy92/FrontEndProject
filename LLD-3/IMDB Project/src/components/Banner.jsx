import React from "react";
import { useState, useEffect } from "react";

function Banner() {
  // const [url, setUrl] = useState(null);

  // const imageurls = [
  //   "https://image.tmdb.org/t/p/original/1BpjcVIztlsk0mym7OLF6CW97eh.jpg",
  //   "https://image.tmdb.org/t/p/original/zxi6WQPVc0uQAG5TtLsKvxYHApC.jpg",
  //   "https://image.tmdb.org/t/p/original/28zX1DO1NJWeS1e573lSJQ9kiVh.jpg",
  //   "https://i.dawn.com/primary/2021/01/5ffea20f2b596.jpg",
  // ];

  // useEffect(() => {
  //   function fetchImage() {
  //     const randomIndex = Math.floor(Math.random() * imageurls.length);
  //     setUrl(imageurls[randomIndex]);
  //   }
  //   fetchImage();
  // }, []);

  const images = [
    "https://image.tmdb.org/t/p/original/1BpjcVIztlsk0mym7OLF6CW97eh.jpg",
    "https://image.tmdb.org/t/p/original/zxi6WQPVc0uQAG5TtLsKvxYHApC.jpg",
    "https://image.tmdb.org/t/p/original/28zX1DO1NJWeS1e573lSJQ9kiVh.jpg",
    "https://i.dawn.com/primary/2021/01/5ffea20f2b596.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Change slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // 5000ms = 5 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);
  return (
    <div
      className="h-[60vh] relative bg-cover bg-top flex items-end"
      style={{
        //backgroundImage: `url(${url})`,
        backgroundImage: `url(${images[currentIndex]})`,
      }}
    >
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

      {/* Banner content */}
      <div className="relative w-full text-center text-white p-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold drop-shadow-lg">
          {/* Movie Title Goes Here */}
          Movie Title {currentIndex + 1}
        </h1>
        <p className="mt-2 text-sm sm:text-base md:text-lg drop-shadow-md">
          This is a short description of the movie. Engaging and exciting!
        </p>

        {/* Buttons */}
        {/* <div className="mt-4 flex justify-center gap-4">
          <button className="px-6 py-2 bg-yellow-400 text-black font-bold rounded hover:bg-yellow-500 transition">
            Watch Now
          </button>
          <button className="px-6 py-2 bg-gray-700 text-white font-bold rounded hover:bg-gray-600 transition">
            Add to Watchlist
          </button>
        </div> */}
      </div>
    </div>
  );
}

export default Banner;
