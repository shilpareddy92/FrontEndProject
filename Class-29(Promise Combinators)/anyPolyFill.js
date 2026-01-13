function fetchUserData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ userId: 1, username: "JohnDoe" }), 1100);
  });
}

function fetchUserPosts(data) {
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
        reject("Failed to fetch comments ❌");
      }
    }, 1000);
  });
}
// Polyfill for Promise.all
/**
 *
 * Accepts an array of promises
 * returns a wrapper promise
 * output of first resolved promise is returned
 * rejects if all promise fails
 */

Promise.myAnyPromise = function (subPromises) {
  const wrapperPromise = new Promise(function (resolve, reject) {
    if (subPromises.length === 0)
      reject(new AggregateError("No promises were provided."));

    let rejections = [];
    let rejectedCount = 0;
    subPromises.forEach((subPromise, index) => {
      Promise.resolve(subPromise)
        .then(resolve) // resolve the promise immediately
        .catch((err) => {
          rejections[index] = err;
          rejectedCount++;
          if (rejectedCount == subPromises.length) {
            reject(
              new AggregateError(rejections, "All promises were rejected.")
            );
          }
        });
    });
  });
  return wrapperPromise;
};

Promise.myAnyPromise([fetchUserData(), fetchUserPosts(), fetchUserComments()])
  .then((results) => {
    console.log(results);
  })
  .catch((err) => {
    console.error("An error occurred:", err);
  });
