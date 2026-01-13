// Goal: Build a basic To-Do list using objects and arrays (no UI).
// Each To-Do item should be an object:
// {
//   task: "Buy groceries",
//   isCompleted: false
// }

// Features to Implement:
//     addTask(task): Adds a new task.
//     removeTask(task): Removes a task.
//     markComplete(task): Marks a task as completed.
//     listTasks(): Lists all tasks, showing completed ones differently.


function createTodoList() {
  let todoList = [];

  function addTask(task) {
    todoList.push({ task: task, isCompleted: false });
    console.log(`Added task: "${task}"`);
  }

  function removeTask(task) {
    let index = todoList.findIndex(singleTask => singleTask.task === task);
    if (index !== -1) {
      todoList.splice(index, 1);
      console.log(`Removed task: "${task}"`);
    } else {
      console.log(`Task "${task}" not found.`);
    }
  }

  function markComplete(task) {
    let index = todoList.findIndex(singleTask => singleTask.task === task);
    if (index !== -1) {
      todoList[index].isCompleted = true;
      console.log(`Marked "${task}" as completed.`);
    } else {
      console.log(`Task "${task}" not found to mark it completed.`);
    }
  }

  function listTasks() {
    if (todoList.length === 0) {
      console.log("No tasks in the list.");
      return;
    }

    todoList.forEach((item, index) => {
      const status = item.isCompleted ? "[✔]" : "[ ]";
      console.log(`${index + 1}. ${status} ${item.task}`);
    });
  }

  return {
    addTask,
    removeTask,
    markComplete,
    listTasks
  };
}
const todo = createTodoList();
todo.addTask("Buy groceries");
todo.addTask("Do Laundry");
todo.addTask("Clean room");
 todo.listTasks();
console.log("----------");
todo.markComplete("Do Laundry");
 todo.listTasks();
console.log("-----");
todo.removeTask("Do Laundry");
 todo.listTasks();