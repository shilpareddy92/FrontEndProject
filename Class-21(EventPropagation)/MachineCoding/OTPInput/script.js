let allInputs = document.querySelectorAll(".input");
console.log(allInputs);

allInputs.forEach(function (inputElement) {
  inputElement.addEventListener("keydown", function (event) {
    // Prevent default behavior for all relevant keys
    if (!isNaN(event.key) || event.key === "Backspace" || event.key === "Delete") {
      event.preventDefault();
    }

    // Handle number input
    if (!isNaN(event.key)) {
      event.target.value = event.key;
      if (event.target.nextElementSibling) {
        event.target.nextElementSibling.focus();
      }
    }
    // Handle Backspace/Delete
    if (event.key === "Backspace" || event.key === "Delete") {
      if (event.target.value !== "") {
        // Current input has a value, just clear it
        event.target.value = "";
      }else if (event.target.previousElementSibling) {
        // Current input empty, move to previous and clear it
        event.target.previousElementSibling.value = "";
        event.target.previousElementSibling.focus();
      }
    }
  });
});

/**What event.preventDefault() does
Normally, when you press a key in an <input>, the browser automatically inserts that character.
event.preventDefault() stops the browser from doing its default action.
This gives you full control over what gets inserted and when focus moves. */

/**
 * When the user types a number, it fills the current input and automatically jumps to the next input, if one exists.
 */

/**Current input has a digit: clear it, stay there.

Current input empty: move left, clear that one, focus it.

No previous input (first box): do nothing, prevent errors. */
