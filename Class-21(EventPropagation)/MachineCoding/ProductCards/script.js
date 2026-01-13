console.log(data);

let mainContainer = document.querySelector("#container")

data.forEach(product =>{
    //create card
    const card = document.createElement('div');
    const rate = Math.round(product.rating.rate);

    let stars = "";
    for (let i = 1; i <= 5; i++) {
    if (i <= rate) {
      stars += "&#9733";   // filled star
    } else {
      stars += "&#9734";   // empty star
    }
  }
    card.innerHTML = `<div class="card">
            <div class="details">
                <span class="product__name">${product.title}</span>
                <br>
                <span class="product__category">${product.category}</span>
                <div class="all__star">${stars}</div>
                <div class="rating__count">Rating Count : <span>${product.rating.count}</span></div>
            </div>
            <div class="btn">
                <button class="btn__buy">Buy Now</button>
            </div>
        </div> -->`

        mainContainer.appendChild(card)
})