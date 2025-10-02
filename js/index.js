// indicate script loaded
console.log('index.js loaded');

//ham toggle button start
const sidebar = document.querySelector(".sidebar1");
const hamIcon = document.querySelector(".ham i"); // the <i> inside the button

function open1() {
  if (sidebar.style.display === "flex") {
    // Close sidebar
    sidebar.style.display = "none";
    hamIcon.classList.remove("fa-xmark");
    hamIcon.classList.add("fa-bars");
  } else {
    // Open sidebar
    sidebar.style.display = "flex";
    hamIcon.classList.remove("fa-bars");
    hamIcon.classList.add("fa-xmark");
  }
}




//hide when sidebar1 is clicked start
const links = document.querySelectorAll(".sidebar .nav-link"); // all nav links inside sidebar
const links1 = document.querySelectorAll(".sidebar1");

links.forEach(link => {
  link.addEventListener("click", function () {
    sidebar.style.display = "none"; // hide sidebar when any link is clicked
    hamIcon.classList.add("fa-bars");
  });
});

links1.forEach(link => {
  link.addEventListener("click", function () {
    sidebar.style.display = "none"; // hide sidebar when any link is clicked
    hamIcon.classList.add("fa-bars");
  });
});

//hide when sidebar1 is clicked end


//slider services start


// swipper initialize

const swiper = new Swiper('.slider-wrapper', {
  grabCursor: true,
  spaceBetween: 30,    // gap between cards
  loop: true,
  initialSlide: 2,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true
  },
  breakpoints: {
    0: {
      slidesPerView: 1, // on mobile
    },
    768: {
      slidesPerView: 2, // on tablets
    },
    1024: {
      slidesPerView: 3, // on desktops
    }
  }
});

//slider services end


//scroll active class start




const sections = document.querySelectorAll("section");
const nav1 = document.querySelectorAll(".navbar1 .nav-link, .contact .nav-link, .sidebar1 .nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 50 && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }

  });

  nav1.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});



//scroll active class end



