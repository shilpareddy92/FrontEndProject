let commentContainer = document.querySelector(".comment-container");
let replyBtn = document.getElementById("reply");
let card = document.querySelector(".card");
let allcomments = document.querySelector(".all-comments");

//create  box layout to enter text dynamically
function createInputBox() {
  let div = document.createElement("div");
  div.setAttribute("class", "comment-reply-section");

  div.innerHTML = `
     <input type="text" placeholder="Write your Reply" , class="input">
    <button class="btn submit">Submit</button>`;

  return div;
  //card.appendChild(div);
}

// add a reply function

function addReply(text) {
  let div = document.createElement("div");
  div.setAttribute("class", "all-comments");

  div.innerHTML = `<div class="card">
    <span class="text">${text}</span>
    <span id="reply" class="reply">Add Reply</span>
</div>`;
  return div;
  //allcomments.appendChild(div);
}
// replyBtn.addEventListener("click", function () {
//   createInputBox();
// });

commentContainer.addEventListener("click", function (e) {
  let replyBtnClicked = e.target.classList.contains("reply");
  let submitBtnCliked = e.target.classList.contains("submit");
  //   console.log(replyBtnClicked)
  //   console.log(submitBtnCliked)

  let closestCard = e.target.closest(".all-comments");

  if (replyBtnClicked === true) {
    //createInputBox();
    closestCard.appendChild(createInputBox());
  }
  if (submitBtnCliked === true) {
    //addReply()
    let commentClosest = e.target.closest(".comment-reply-section");
    closestCard.appendChild(addReply(commentClosest.children[0].value));
    commentClosest.remove() 
  }
});
