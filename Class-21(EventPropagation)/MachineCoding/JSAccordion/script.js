// Write JS code for accordion here
let selectedBtn = document.querySelectorAll(".accordion-button");

selectedBtn.forEach(function (eachBtn) {
    eachBtn.addEventListener("click", function () {
        const content = eachBtn.nextElementSibling;

        if (content.style.display === "block") {
            content.style.display = 'none'
        }
        else{
             content.style.display = "block"
        }
    });
  });

