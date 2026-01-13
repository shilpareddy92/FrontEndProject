function placeOrder(drink) {
  return new Promise(function (resolve, reject) {
    if (drink === "coffee") {
      resolve("Order taken");
    } else {
      reject("Cannot take the Order");
    }
  });
}

function processOrder(orderPlaced) {
  return new Promise(function (resolve) {
    resolve(`${orderPlaced} is Served.`);
  });
}

function generateBill() {
  return new Promise(function (resolve) {
    resolve(`Bill Generated`);
  });
}

//Chain promises for the baove
// placeOrder("coffee")
//   .then(function (orderStatus) {
//     console.log(orderStatus);
//     return orderStatus;
//   })
//   .then(function (prepareOrder) {
//     let orderReady = processOrder(prepareOrder);
//     return orderReady;
//   })
//   .then(function (orderReady) {
//     console.log(orderReady);
//   })
//   .catch(function (err) {
//     console.log(err);
//   });

//async await

async function serveOrder() {
  try {
    let placedOrder = await placeOrder("coffee");//tea
    console.log(placedOrder);
    let orderReady = await processOrder(placedOrder);
    console.log(orderReady);
    let billGenerated = await generateBill();
    console.log(billGenerated);
  } catch (error) {
    console.log(error);
  }
}

serveOrder();
