window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".custom-navbar");

  if(window.scrollY > 50){
    navbar.style.background = "rgba(0,0,0,0.45)";
    navbar.style.backdropFilter = "blur(15px)";
  }

  else{
    navbar.style.background = "rgba(0,0,0,0.15)";
  }

});


// Fade Animation

const cards = document.querySelectorAll(
  ".project-card, .about-card, .contact-card, .profile-card"
);

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

});

cards.forEach((card) => {

  card.classList.add("hidden");
  observer.observe(card);

});