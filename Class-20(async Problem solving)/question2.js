// Task:
// Fetch a random cat fact from "https://catfact.ninja/fact" and log it.
// Use promise chaining to handle the fetch request. Log any errors that occur.

function fetchRandomCatByPromise() {
    console.log("fetchRandomCatByPromise")
  fetch(`https://catfact.ninja/fact`)
    .then((response) => response.json()) // parse the response as JSON
    .then((data) => console.log(data.fact)) // log the cat fact
    .catch((err) => console.error("Error:", err)); // catch any errors
    console.log("Promise: completed (but fetch is still running!)");
}



async function fetchRandomCatByAsyncAwait() {
    console.log("fetchRandomCatByAsyncAwait")
  try {
    let endpoint = "https://catfact.ninja/fact";
    let response = await fetch(endpoint);
    if (!response.ok) {
      let errorText = await response.text();
      throw new Error(
        `HTTP error! status: ${response.status}, message: ${errorText}`
      );
    }
    let data = await response.json();
    console.log(data.fact);
    return data.fact; // Optionally return the fact for further use
  } catch (err) {
    console.error("Error:", err.message);
  }
  console.log("Async: completed (this runs AFTER the fetch)");
}

console.log("=== Starting Promise version ===");
fetchRandomCatByPromise();

console.log("\n=== Starting Async version ===");
fetchRandomCatByAsyncAwait();