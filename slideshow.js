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

localStorage.getItem("darkModeOn");
let darkModeOn = document.querySelector("darkModeOn");

function lightAndDark(){
  let e = document.querySelector(body);
  e.classList.add('dark');
  e.classList.delete('dark');
  e.classList.toggle('dark');
  localStorage.darkModeOn = localStorage.darkModeOn.getI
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