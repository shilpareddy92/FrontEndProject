// Modal Pop up and Modal pop Down
const addBtn = document.querySelector(".add-btn");
let removeBtn = document.querySelector(".remove-btn");
const modalCont = document.querySelector(".modal-cont");
const taskArea = document.querySelector(".textArea-cont");
const mainCont = document.querySelector(".main-cont");
const allPriorityColors = document.querySelectorAll(".priority-color");
const toolBoxPriorityColors = document.querySelectorAll(".color"); //tool box colors

const colors = ["lightpink", "lightgreen", "lightblue", "black"];
// representing all the tickets
const ticketArr = [];

const lockClass = "fa-lock";
const unlockClass = "fa-lock-open";

// Flags
let addBtnFlag = false;
let removeTaskFlag = false;
let modalPriorityColor = colors[colors.length - 1];

// ui -> load -> check the local storage -> data -> show those ticket
function init() {
  // 1. check the local storage ->data ->
  const data = localStorage.getItem("ticketsArr");
  //console.log("tasks in last load",data)
  // 2. show those ticket-> create
  if (data) {
    const jsonData = JSON.parse(data);
    for (let i = 0; i < jsonData.length; i++) {
      const ticketData = jsonData[i];
      //console.log(ticketData)
      createTicket(ticketData.task, ticketData.id, ticketData.color);
    }
  }
}

init();

addBtn.addEventListener("click", function () {
  addBtnFlag = !addBtnFlag;
  if (addBtnFlag === true) {
    // Open the Modal
    modalCont.style.display = "flex";
  } else {
    // Close the Modal
    modalCont.style.display = "none";
  }
});
// -> ticket = {id, color, description }
// Modal Event to get the task and createTicket
modalCont.addEventListener("keydown", function (e) {
  if (e.key == "Shift") {
    let id = shortid();
    // let id =( Math.random()*1000000).toFixed(0) not optimal
    console.log(id);
    let task = taskArea.value;

    createTicket(task, id, modalPriorityColor);
    taskArea.value = "";
    modalCont.style.display = "none";
    addBtnFlag = false;
  }
});

// Create Ticket Function
function createTicket(ticketTask, ticketID, ticketColor) {
  let ticketCont = document.createElement("div");
  ticketCont.setAttribute("class", "ticket-cont"); //dynamic ticket creation

  ticketCont.innerHTML = `
    <div class="ticket-color" style="background-color: ${ticketColor};" ></div>
             <div class="ticket-id">${ticketID}</div>
             <div class="task-area">${ticketTask}</div>
              <div class="ticket-lock">
                <i class="fa-solid fa-lock"></i> 
              </div>
    `;
  mainCont.appendChild(ticketCont, ticketID);
  handleRemoval(ticketCont, ticketID);
  handleLock(ticketCont, ticketID);
  handleColor(ticketCont, ticketID);
  const ticketData = {
    id: ticketID,
    task: ticketTask,
    color: ticketColor,
  };
  // adding the ticket data in your  ticket array
  ticketArr.push(ticketData);
  //console.log(ticketArr);
  updateLocalStorage();
}

// moving the active class on priority color boxes
allPriorityColors.forEach(function (colorElement) {
  colorElement.addEventListener("click", function () {
    allPriorityColors.forEach(function (priorityColor) {
      priorityColor.classList.remove("active");
    });
    colorElement.classList.add("active");
    modalPriorityColor = colorElement.classList[0];
  });
});

// locking Mechanism
function handleLock(ticket, ticketID) {
  let ticketLockCont = ticket.querySelector(".ticket-lock");
  let ticketLockIcon = ticketLockCont.children[0];
  let ticketTaskArea = ticket.querySelector(".task-area");

  ticketLockIcon.addEventListener("click", function () {
    if (ticketLockIcon.classList.contains(lockClass)) {
      ticketLockIcon.classList.remove(lockClass);
      ticketLockIcon.classList.add(unlockClass);
      // when the lock is open allow to edit task
      ticketTaskArea.setAttribute("contenteditable", "true");
    } else {
      ticketLockIcon.classList.remove(unlockClass);
      ticketLockIcon.classList.add(lockClass);
      ticketTaskArea.setAttribute("contenteditable", "false");
    }
    console.log(ticketLockIcon);
    // fetch the content
    const updatedTask = ticketTaskArea.textContent;
    // search through the ticktets -> update the color
    // ticketArr.forEach((currentticket) => {
    //   if (currentticket.id === ticketID) {
    //     currentticket.task = updatedTask;
    //   }
    // });
    const index = ticketArr.findIndex((currentticket) => {
      return currentticket.id == ticketID;
    });
    if (index !== -1) {
      ticketArr[index].task = updatedTask;
    }
    updateLocalStorage();
  });
}

function handleColor(ticket, ticketID) {
  let ticketColorBand = ticket.querySelector(".ticket-color");

  ticketColorBand.addEventListener("click", function () {
    let currColor = ticketColorBand.style.backgroundColor;

    let currColorIndex = colors.findIndex(function (color) {
      return color === currColor;
    });
    currColorIndex++;
    //let newColorIndex = (currColorIndex+1) % colors.length;
    let newColorIndex = currColorIndex % colors.length;
    let newColor = colors[newColorIndex];
    console.log(newColor);
    ticketColorBand.style.backgroundColor = newColor;
    // // fetch the content
    // const updatedColor = ticketColorBand.style.backgroundColor;
    // // search through the ticktets -> update the content
    // ticketArr.forEach((currentticket) => {
    //   if(currentticket.id === ticketID){
    //     currentticket.color = updatedColor;
    //   }
    // });
    // update the modified array
    const index = ticketArr.findIndex((currentticket) => {
      return currentticket.id == ticketID;
    });
    if (index !== -1) {
      ticketArr[index].color = newColor;
    }
    updateLocalStorage();
  });
}

toolBoxPriorityColors.forEach(function (color) {
  color.addEventListener("click", function () {
    let allTickets = document.querySelectorAll(".ticket-cont");
    let selectedColor = color.classList[0];

    if (selectedColor === "all") {
      // Show ALL tickets
      allTickets.forEach((ticket) => {
        ticket.style.display = "block";
      });
      return;
    }
    // Otherwise filter by color
    allTickets.forEach(function (ticket) {
      let ticketColorBand = ticket.querySelector(".ticket-color");
      if (ticketColorBand.style.backgroundColor == selectedColor) {
        ticket.style.display = "block";
      } else {
        ticket.style.display = "none";
      }
    });
  });
});

removeBtn.addEventListener("click", function () {
  removeTaskFlag = !removeTaskFlag;
  if (removeTaskFlag == true) {
    alert("delete button has been activated");
    removeBtn.style.color = "red";
  } else {
    removeBtn.style.color = "white";
  }
});

function updateLocalStorage() {
  localStorage.setItem("ticketsArr", JSON.stringify(ticketArr));
}

function handleRemoval(ticket, ticketID) {
  ticket.addEventListener("click", function () {
    if (!removeTaskFlag) return;

    const index = ticketArr.findIndex((currentticket) => {
      return currentticket.id == ticketID;
    });

    if (index !== -1) {
      ticketArr.splice(index, 1); // Remove from array
      ticket.remove(); // Remove from DOM

      updateLocalStorage();
    }
  });
}

function handleRemoval(ticket) {
  ticket.addEventListener("click", function () {
    if (!removeTaskFlag) return;
    else {
      ticket.remove();
    }
  });
}

