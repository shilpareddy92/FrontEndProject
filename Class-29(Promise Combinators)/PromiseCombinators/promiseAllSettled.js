function fetchUserData() {
  return new Promise((resolve) => {
    setTimeout(
      () =>
        resolve({
          userId: 1,
          username: "JohnDoe",
        }),
      1000
    );
  });
}

function fetchUserPosts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Post 1", "Post 2", "Post 3"]), 1000);
  });
}

function fetchUserComments() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let success = Math.random() > 0.1; // 50% chance of failure
      if (success) {
        resolve(["Nice!", "Interesting post", "Subscribed!"]);
      } else {
        reject("Failed to fetch comments ❌"); // for fail 0.1
      }
    }, 800);
  });
}

// fetchUserData()
//   .then((data) => {
//     console.log(data);
//     return fetchUserPosts();
//   })
//   .then((posts) => {
//     console.log(posts);
//   })
//   .catch((err) => {
//     console.log(err);
//   });


//Promise.allSettledtakes array of promises ->Promise.all. ['result1' , 'result2' ]
//Waits for all promises to finish, regardless of success or failure.
//Returns an array of objects describing the outcome of each promise:
//waits for all regardless of failures
Promise.allSettled([fetchUserData(), fetchUserPosts(), fetchUserComments()])
  .then(function (results) {
    //console.log(results);
    console.log(results[0]);
    console.log(results[1]);
    console.log(results[2]);
  })
  .catch((error) => {
    console.error("An error occurred:", error);
  });
//Promise.allSettled 
// When partial results are acceptable. 
// (e.g., news feeds, weather data from multiple APIs, 
// product price comparisons)
// Use Promise.allSettled when:

// ✔ You want all outcomes, even if some fail
// ✔ Partial success is acceptable
// ✔ Example: Fetch multiple optional resources, log all results, continue anyway
/**{ status: 'fulfilled', value: { userId: 1, username: 'JohnDoe' } }
{ status: 'fulfilled', value: [ 'Post 1', 'Post 2', 'Post 3' ] }
{
  status: 'fulfilled',
  value: [ 'Nice!', 'Interesting post', 'Subscribed!' ]
}
anw217717@anw217717-LV9M PromiseCombinators % node ./promiseAllSettled.js
{ status: 'fulfilled', value: { userId: 1, username: 'JohnDoe' } }
{ status: 'fulfilled', value: [ 'Post 1', 'Post 2', 'Post 3' ] }
{ status: 'rejected', reason: 'Failed to fetch comments ❌' } */
