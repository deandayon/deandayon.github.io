let slideIndex;
window.addEventListener("DOMContentLoaded", function(){
    slideIndex = 1;
    showSlide(slideIndex);
    document.getElementById("button-prev").addEventListener("click", () => {
        slideIndex--;
        showSlide(slideIndex);
    });
    document.getElementById("button-next").addEventListener("click", () => {
        slideIndex++;
        showSlide(slideIndex);
    });
});
window.addEventListener("DOMContentLoaded", domLoaded);

function domLoaded() {
    // for dark mode toggle
    let darkModeCheckbox = document.querySelector(`#darkMode`);
    let mqDarkMode = window.matchMedia(`(prefers-color-scheme: dark)`);
    if (darkModeCheckbox !== null) {
        // if local preference already exists, then use that,
        // otherwise check media query
        if (localStorage.getItem("darkMode") !== null) {
            darkModeCheckbox.checked = (localStorage.getItem("darkMode") !== "false");
        } else {
            darkModeCheckbox.checked = mqDarkMode.matches;
        }
        switchDarkMode();
        mqDarkMode.addEventListener("change", function() {
            darkModeCheckbox.checked = mqDarkMode.matches;
            switchDarkMode();
        });
        darkModeCheckbox.addEventListener("input", switchDarkMode);
        // note this function is local to where checkbox exists
        function switchDarkMode() {
            if (darkModeCheckbox.checked) {
                document.querySelector(`body`).classList.add("dark");
            } else {
                document.querySelector(`body`).classList.remove("dark");
            }
            localStorage.setItem("darkMode", darkModeCheckbox.checked);
        }
    }
}

function showSlide(n) {
  let slides = document.getElementsByClassName("slide");
  if (n > slides.length) slideIndex = 1;
  if (n < 1) slideIndex = slides.length;
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slides[slideIndex-1].style.display = "block";
}