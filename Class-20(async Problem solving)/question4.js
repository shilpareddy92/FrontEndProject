// Build a simple dog image gallery
// that fetches three random dog images
// from "https://dog.ceo/api/breeds/image/random"
// in parallel using a Promise method.
// Clicking the "Get Dogs" button should display
// three new random images in the UI.
// Clear previous images before displaying new ones.
// Handle errors if fetching fails.

let getImages = document.getElementById("fetchDogsBtn");
console.log(getImages);
getImages.addEventListener("click", fetchDogs);

async function fetchDogs() {
  try {
    const urls = [
      "https://dog.ceo/api/breeds/image/random",
      "https://dog.ceo/api/breeds/image/random",
      "https://dog.ceo/api/breeds/image/random", //random/
    ];

    const responses = await Promise.all(urls.map((url) => fetch(url)));
    const data = await Promise.all(
      responses.map((response) => response.json())
    );

    console.log(data);

    const container = document.getElementById("dogContainer");
    container.innerHTML = ""; // Clear

    data.forEach((dog) => {
      let image = document.createElement("img");
      image.src = dog.message;
      container.appendChild(image);
    });
  } catch (error) {
    alert("Error fetching dog images: " + error.message);
  }
}

//Case 1 — URL returns invalid JSON → your code throws an error
/*https://dog.ceo/api/breeds/image/random/ (wrong URL) This returns HTML, not JSON. 
  But response.json() cannot convert HTML to JSON, so it throws an error.
  This goes into your catch(error) block.
  This makes the Promise reject.
  and one Promise rejects, then:
  Promise.all() rejects
  Your catch block runs.*/

/*Case 2 — URL returns valid JSON, even though it is wrong
  https://dog.ceo/api/breeds/image/image
  When you open it in your browser, you get something like:
    {
    "status": "error",
    "message": "No route found"
    }
That is valid JSON, so: fetch(url) works 
response.json() works 
No JavaScript error is thrown 
Therefore your catch block does NOT run 
Even though the API inside says “error”, JavaScript still considers it successful because the JSON is valid.
This Promise does NOT reject Since none of the Promises reject Your catch block does NOT run.*/
