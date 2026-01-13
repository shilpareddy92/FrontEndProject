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

//Promise Combinators
//Promise.all takes array of promises ->Promise.all. ['result1' , 'result2' ]
//Promise itself is promise which will check whether given all promises(input promises) are resolved
//fulfills when all promises succeed → result is an array of all results (same order as input).
//rejects immediately if any promise fails → with that first error.
Promise.all([fetchUserData(), fetchUserPosts(), fetchUserComments()])
  .then(function (results) {
    console.log(results);
    console.log(results[0]);
    console.log(results[1]);
    console.log(results[2]);
  })
  .catch((error) => {
    console.error("An error occurred:", error);
  });

// /*Promise.all → When all results are mandatory. 
// // (e.g., payment transaction requires user, 
// // account, and bank API all to succeed)*/
// Use Promise.all when:

// ✔ All results are required
// ✔ You cannot continue if even one fails
// ✔ Example: Load page data where EVERYTHING is needed
