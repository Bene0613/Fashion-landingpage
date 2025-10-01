
function readmoreP() {
    let p = document.getElementById("info");
    let btn = document.getElementById("toggle");
    if (p.style.display === "none") {
        p.style.display = "block";
        btn.value = "Read less";
    } else {
        p.style.display = "none";
        btn.value = "Read more";
    }
}

let currentSlide = 0;

function moveCarousel(direction) {
    const carouselInner = document.querySelector('.carouselInside');
    const totalSlides = document.querySelectorAll('.box').length;
    const slidesToShow = window.innerWidth >= 750 ? 2 : 1;

    currentSlide += direction;
    if (currentSlide < 0) {
        currentSlide = Math.floor((totalSlides - 1) / slidesToShow);
    } else if (currentSlide > Math.floor((totalSlides - 1) / slidesToShow)) {
        currentSlide = 0;
    }

    const slideWidth = carouselInner.children[0].offsetWidth;
    carouselInner.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
}

window.addEventListener('resize', () => {
    moveCarousel(0); 
});

document.querySelector("#submit-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const emailInput = document.querySelector("#email").value.trim();
  const errorMsg = document.querySelector(".error");
  const successMsg = document.querySelector(".done-hidden");

  errorMsg.classList.add("hidden");
  successMsg.classList.add("hidden");

  if (emailInput === "") {
    errorMsg.textContent = "Email address cannot be empty";
    errorMsg.classList.remove("hidden");
    return;
  }

  if (!emailInput.includes("@") || !emailInput.includes(".")) {
    errorMsg.textContent = "Please enter a valid email address";
    errorMsg.classList.remove("hidden");
    return;
  }

  successMsg.textContent = "Thank you for subscribing!";
  successMsg.classList.remove("hidden");

  document.querySelector("#email").value = "";
});
