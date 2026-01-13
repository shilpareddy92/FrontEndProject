function fetchFromOpenWeather() {
  return new Promise((resolve, reject) =>
    //setTimeout(() => resolve("Open Weather"), 1000)
    setTimeout(() => resolve("No Data from OpenWeather"), 1000)
  );
}

function fetchFromWeatherAPI() {
  return new Promise((resolve, reject) =>
    //setTimeout(() => resolve("Weather APT"), 1000)
    setTimeout(() => reject("rejected with no data on WeatherAPI"), 100)
  );
}

function fetchFromAccuWeather() {
  return new Promise((resolve, reject) =>
    //setTimeout(() => resolve("Accu Weather"), 1000)
    setTimeout(() => reject("No Data from AccuWeather"), 1200)
  );
}

function promiseRace(iterable) {
  return new Promise(function (resolve, reject) {
    iterable.forEach((subPromise) => {
      Promise.resolve(subPromise)
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          reject(err);
        });
    });
  });
}

promiseRace([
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
