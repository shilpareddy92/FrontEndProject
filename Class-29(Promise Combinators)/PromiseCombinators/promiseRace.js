function fetchFromOpenWeather() {
  return new Promise((resolve, reject) =>
    //setTimeout(() => resolve("Open Weather"), 1000)
    setTimeout(() => reject("No Data from OpenWeather"), 1000)
  );
}

function fetchFromWeatherAPI() {
  return new Promise((resolve, reject) =>
    //setTimeout(() => resolve("Weather APT"), 1000)
    setTimeout(() => reject("rejected with no data on WeatherAPI"), 1700)
  );
}

function fetchFromAccuWeather() {
  return new Promise((resolve, reject) =>
    //setTimeout(() => resolve("Accu Weather"), 1000)
    setTimeout(() => reject("No Data from AccuWeather"), 1200)
  );
}

/*Takes an array of promises
Whichever promise settles first (resolve or reject) wins the race
Returns a promise with that first outcome
Give me the result of the fastest promise.
It doesn’t wait for all.
It doesn’t care about success or failure.
It just returns the first completed promise.*/

Promise.race([
  fetchFromOpenWeather(),
  fetchFromWeatherAPI(),
  fetchFromAccuWeather(),
])
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.error(err);
  });

// Fastest CDN / Server Selection
// Web apps sometimes send the same request to:
// Server A, Server B. Server C
// Whichever responds first → that server is used.
// This is used in:
// Content Delivery Networks (CDNs)
// Video streaming platforms
// Multiplayer games (choose lowest-latency server)
// Promise.race picks the fastest server.
