// Since APIs can sometimes be slow or unreliable,
// you’ll use Promise.any() to fetch data from
// three different sources at once
// and display the first successful response.

// User Flow:

// The user clicks the "Get Space Fact" button.
// The app sends three simultaneous
//API requests to fetch space facts.
// The first successful API response
//is displayed on the screen.
// If all APIs fail, an error message is shown instead.
// 1️⃣ If the first API returns a fact,
// display the "explanation" key as "🌌 NASA Fact: [fact]".
// 2️⃣ If the second API returns a fact, display the "summary"
// key as "🚀 SpaceX: [fact]".
// 3️⃣ If the third API returns a fact,
//display the number of astronauts in space as "👨‍🚀
//There are currently [number] astronauts in space!".

// https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
//https://api.spacexdata.com/v4/company
//http://api.open-notify.org/astros.json

let getSpaceFact = document.getElementById("fetchFactBtn");
const container = document.getElementById("factContainer");
getSpaceFact.addEventListener("click", fetchRandomSpaceFact);

async function fetchRandomSpaceFact() {
  container.style.display = "block";
  container.innerHTML = "Loading...";
  try {
    const urls = [
      // "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY",
      "https://api.spacexdata.com/v4/company",
      "http://api.open-notify.org/astros.json",
    ];

    const firstSuccess = await Promise.any(
      urls.map((url) =>
        fetch(url)
          .then((res) => {
            if (!res.ok) {
              throw new Error(`Request failed: ${url}`);
            }
            return res.json();
          })
          .then((data) => {
            if (data.explanation) {
              return `🌌 NASA Fact: ${data.explanation}`;
            } else if (data.summary) {
              return `🚀 SpaceX:${data.summary}`;
            } else if (data.number !== undefined) {
              return `👨‍🚀 There are currently ${data.number} astronauts in space!`;
            } else {
              throw new Error("No recognizable data returned.");
            }
          })
      )
    );

    container.innerHTML = firstSuccess;
  } catch (error) {
    container.innerHTML = "❌ All APIs failed. Please try again later.";
    console.error("Error fetching space facts: " + error.message);
  }
}
