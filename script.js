// ===============================
// TEAHOP SLIDER SYSTEM
// CLEAN + SMOOTH + NO OVERLAP
// ===============================

// ===============================
// LOADER
// ===============================

window.addEventListener("load", () => {

  const loader = document.querySelector(".loader");

  if (loader) {

    setTimeout(() => {

      loader.classList.add("hide-loader");

    }, 1000);

  }

});

// ===============================
// MOBILE NAV
// ===============================

const hamburger =
  document.querySelector(".hamburger");

const navLinks =
  document.querySelector(".nav-links");

if (hamburger) {

  hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon =
      hamburger.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");

  });

}

// ===============================
// HEADER SCROLL
// ===============================

const header =
  document.querySelector(".header");

window.addEventListener("scroll", () => {

  if (window.scrollY > 40) {

    header.classList.add("scrolled");

  } else {

    header.classList.remove("scrolled");

  }

});

// ===============================
// SLIDER ELEMENTS
// ===============================

const products =
  document.querySelectorAll(".product");

const title =
  document.getElementById("title");

const description =
  document.getElementById("description");

const subtitle =
  document.getElementById("subtitle");

const extra =
  document.getElementById("extra");

const nextBtn =
  document.getElementById("next");

const prevBtn =
  document.getElementById("prev");

const body =
  document.body;

// ===============================
// FLAVOUR DATA
// ===============================

const flavours = [

  {
    title: "Hazelnut Bliss",

    desc:
      "Smooth creamy coffee infused with roasted hazelnut notes and luxurious cold brew textures.",

    subtitle:
      "Crafted For Summer Vibes",

    extra:
      "Premium roasted coffee blended into silky smooth hazelnut cream.",

    theme:
      "theme-0"
  },

  {
    title: "Mint Mocha",

    desc:
      "Refreshing mint mocha fusion layered with chilled creamy espresso.",

    subtitle:
      "Cool Mint Experience",

    extra:
      "Fresh mint flavors balanced with smooth chocolate mocha textures.",

    theme:
      "theme-1"
  },

  {
    title: "Berry Latte",

    desc:
      "Sweet berry latte infused with creamy espresso and soft velvet textures.",

    subtitle:
      "Berry Cream Collection",

    extra:
      "Dessert inspired premium berry coffee designed for summer moods.",

    theme:
      "theme-2"
  },

  {
    title: "Cherry Espresso",

    desc:
      "Deep roasted espresso elevated with rich cherry infused aromas.",

    subtitle:
      "Bold Cherry Roast",

    extra:
      "Luxury espresso experience crafted with smooth cherry sweetness.",

    theme:
      "theme-3"
  }

];

// ===============================
// VARIABLES
// ===============================

let currentIndex = 0;

let isAnimating = false;

let autoSlide;

// ===============================
// UPDATE SLIDER
// ===============================

function updateSlider() {

  // REMOVE ALL CLASSES

  products.forEach((product) => {

    product.classList.remove(
      "active",
      "left",
      "right",
      "hidden"
    );

  });

  // INDEXES

  const prevIndex =
    (currentIndex - 1 + products.length)
    % products.length;

  const nextIndex =
    (currentIndex + 1)
    % products.length;

  // APPLY CLASSES

  products[currentIndex]
    .classList.add("active");

  products[prevIndex]
    .classList.add("left");

  products[nextIndex]
    .classList.add("right");

  // HIDE OTHERS

  products.forEach((product, index) => {

    if (
      index !== currentIndex &&
      index !== prevIndex &&
      index !== nextIndex
    ) {

      product.classList.add("hidden");

    }

  });

  // ===============================
  // TEXT UPDATE
  // ===============================

  gsap.to(
    [
      title,
      description,
      subtitle,
      extra
    ],
    {
      opacity: 0,
      y: 20,
      duration: 0.25,

      onComplete: () => {

        title.innerText =
          flavours[currentIndex].title;

        description.innerText =
          flavours[currentIndex].desc;

        subtitle.innerText =
          flavours[currentIndex].subtitle;

        extra.innerText =
          flavours[currentIndex].extra;

        gsap.to(
          [
            title,
            description,
            subtitle,
            extra
          ],
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.06,
            ease: "power3.out"
          }
        );

      }

    }
  );

  // ===============================
  // BODY THEMES
  // ===============================

  body.classList.remove(
    "theme-0",
    "theme-1",
    "theme-2",
    "theme-3"
  );

  body.classList.add(
    flavours[currentIndex].theme
  );

}

// ===============================
// CHANGE SLIDE
// ===============================

function changeSlide(direction) {

  if (isAnimating) return;

  isAnimating = true;

  const currentProduct =
    products[currentIndex];

  // EXIT ANIMATION
  gsap.to(currentProduct, {

    x: direction > 0 ? -120 : 120,

    scale: 0.85,

    opacity: 0,

    filter: "blur(6px)",

    duration: 0.45,

    ease: "power3.inOut"

  });

  // CHANGE INDEX
  currentIndex += direction;

  // LOOP
  if (currentIndex >= products.length) {

    currentIndex = 0;

  }

  if (currentIndex < 0) {

    currentIndex =
      products.length - 1;

  }

  setTimeout(() => {

    updateSlider();

    const newProduct =
      products[currentIndex];

    // ENTRY ANIMATION
    gsap.fromTo(

      newProduct,

      {
        x: direction > 0 ? 120 : -120,

        scale: 0.8,

        opacity: 0,

        filter: "blur(6px)"
      },

      {
        x: 0,

        scale: 1,

        opacity: 1,

        filter: "blur(0px)",

        duration: 0.9,

        ease: "power4.out",

        onComplete: () => {

          isAnimating = false;

        }

      }

    );

  }, 250);

}

// ===============================
// BUTTON EVENTS
// ===============================

nextBtn.addEventListener("click", () => {

  changeSlide(1);

  resetAutoSlide();

});

prevBtn.addEventListener("click", () => {

  changeSlide(-1);

  resetAutoSlide();

});

// ===============================
// AUTO SLIDE
// ===============================

function startAutoSlide() {

  autoSlide = setInterval(() => {

    changeSlide(1);

  }, 5000);

}

function resetAutoSlide() {

  clearInterval(autoSlide);

  startAutoSlide();

}

startAutoSlide();

// ===============================
// INITIAL LOAD
// ===============================

updateSlider();

// ===============================
// MOUSE PARALLAX
// ===============================

// ===============================
// MOUSE PARALLAX
// ===============================

const slider =
  document.querySelector(".slider");

window.addEventListener("mousemove", (e) => {

  if (window.innerWidth < 900) return;

  const x =
    (window.innerWidth / 2 - e.clientX)
    / 50;

  const y =
    (window.innerHeight / 2 - e.clientY)
    / 50;

  gsap.to(slider, {

    x: x,
    y: y,

    rotateY: -x / 4,
    rotateX: y / 4,

    duration: 1,
    ease: "power3.out"

  });

});
// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

const buttons =
  document.querySelectorAll("button");

buttons.forEach((button) => {

  button.addEventListener("click", (e) => {

    const ripple =
      document.createElement("span");

    ripple.classList.add("ripple");

    const rect =
      button.getBoundingClientRect();

    ripple.style.left =
      `${e.clientX - rect.left}px`;

    ripple.style.top =
      `${e.clientY - rect.top}px`;

    button.appendChild(ripple);

    setTimeout(() => {

      ripple.remove();

    }, 600);

  });

});

// ===============================
// GSAP INTRO
// ===============================

gsap.from(".navbar", {

  y: -80,
  opacity: 0,
  duration: 1,
  ease: "power4.out"

});

gsap.from(".left", {

  x: -100,
  opacity: 0,
  duration: 1.2,
  delay: 0.3,
  ease: "power4.out"

});

gsap.from(".right", {

  x: 100,
  opacity: 0,
  duration: 1.2,
  delay: 0.4,
  ease: "power4.out"

});

// ===============================
// CONSOLE BRANDING
// ===============================

console.log(`

████████╗███████╗ █████╗ ██╗  ██╗ ██████╗ ██████╗
╚══██╔══╝██╔════╝██╔══██╗██║  ██║██╔═══██╗██╔══██╗
   ██║   █████╗  ███████║███████║██║   ██║██████╔╝
   ██║   ██╔══╝  ██╔══██║██╔══██║██║   ██║██╔═══╝
   ██║   ███████╗██║  ██║██║  ██║╚██████╔╝██║
   ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═╝

TeaHop Slider Loaded Successfully

`);