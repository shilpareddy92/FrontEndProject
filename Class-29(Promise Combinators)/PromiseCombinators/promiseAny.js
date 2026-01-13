function fetchFromOpenWeather() {
  return new Promise((resolve, reject) =>
    //setTimeout(() => resolve("Open Weather"), 1000)
    setTimeout(() => reject("No Data from OpenWeather"), 1000)
  );
}

function fetchFromWeatherAPI() {
  return new Promise((resolve, reject) =>
    //setTimeout(() => resolve("Weather APT"), 2000)
    setTimeout(() => reject("rejected with no data on WeatherAPI"), 1700)
  );
}

function fetchFromAccuWeather() {
  return new Promise((resolve, reject) =>
    //setTimeout(() => resolve("Accu Weather"), 1000)
    setTimeout(() => reject("No Data from AccuWeather"), 1200)
  );
}

/**
 * Returns the first successful promise
✔ Ignores failures
✔ Keeps waiting until one resolves
❌ Only rejects if ALL promises fail ->[AggregateError: All promises were rejected] {
“Give me the first successful result, I don’t care if others fail.”
 */
Promise.any([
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
/**Real-time Low-Latency Responses

Stock/crypto apps may pull prices from several exchanges:

Exchange A: fails

Exchange B: slow

Exchange C: responds fast → use that result

Promise.any ensures fast + successful data */
// [AggregateError: All promises were rejected] {
//   [errors]: [
//     'No Data from OpenWeather',
//     'rejected with no data on WeatherAPI',
//     'No Data from AccuWeather'
//   ]
// }
