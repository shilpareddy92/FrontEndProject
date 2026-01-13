function fetchUserData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ userId: 1, username: "JohnDoe" }), 1000);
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
      let success = Math.random() > 0.9; // 50% chance of failure
      if (success) {
        resolve(["Nice!", "Interesting post", "Subscribed!"]);
      } else {
        reject("Failed to fetch comments ❌");
      }
    }, 800);
  });
}

// Polyfill for Promise.allsettled
/**
 * Takes an array (or iterable) of promises or values
 * Returns a wrapper promise
 * The wrapper promise resolves only after all input promises settle
 * Irrespective of fulfillment or rejection, it provides the status of every promise
 * The result preserves the input order
 */

Promise.myAllSettledPromise = function (subPromisesArray) {
  const wrapperPromise = new Promise(function (resolve, reject) {
    const result = [];
    let total = 0;

    if (subPromisesArray.length === 0) {
      resolve(result);
      return;
    }
    subPromisesArray.forEach((subPromise, index) => {
      Promise.resolve(subPromise)
        .then((res) => {
          result[index] = {
            status: "fulfilled",
             value: res,
          };
        })
        .catch((reason) => {
          result[index] = {
            status: 'rejected',
            reason,
          };
        }).finally(() => {
          total++;
          if (total === subPromisesArray.length) {
            resolve(result);
          }
        });;
    });
  });
  return wrapperPromise;
};

Promise.myAllSettledPromise([fetchUserData(), fetchUserPosts(), fetchUserComments()])
  .then((results) => {
    console.log(results);
    console.log(results[0]);
    console.log(results[1]);
    console.log(results[2]);
  })
  .catch((err) => {
    console.error("An error occurred:", err);
  });
